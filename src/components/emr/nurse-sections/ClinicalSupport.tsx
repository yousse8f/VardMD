import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { 
  Heart, 
  Search, 
  Filter,
  Clock,
  User,
  MapPin,
  AlertCircle,
  CheckCircle,
  Syringe,
  Activity,
  FileText,
  Phone,
  MessageSquare
} from "lucide-react";
import { getPatientImage } from "../../../utils/patientImages";
import { StartTaskModal } from "./StartTaskModal";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../../ui/dialog";
import { toast } from "sonner@2.0.3";
import { AddNotesModal } from "./NurseModals";

interface ClinicalTask {
  id: string;
  patient: string;
  patientId: string;
  time: string;
  taskType: 'medication' | 'procedure' | 'assessment' | 'monitoring';
  description: string;
  location: string;
  priority: 'urgent' | 'high' | 'normal';
  status: 'pending' | 'in-progress' | 'completed';
  assignedBy: string;
  dueTime: string;
}

const mockClinicalTasks: ClinicalTask[] = [
  {
    id: '1',
    patient: 'Chidinma Eze',
    patientId: 'PT-2024-0234',
    time: '09:30 AM',
    taskType: 'medication',
    description: 'Administer insulin injection - 10 units subcutaneous',
    location: 'Ward B - Room 205',
    priority: 'high',
    status: 'pending',
    assignedBy: 'Dr. Adeyemi Okonkwo',
    dueTime: '10:00 AM'
  },
  {
    id: '2',
    patient: 'Emeka Okafor',
    patientId: 'PT-2024-0567',
    time: '10:00 AM',
    taskType: 'procedure',
    description: 'Wound dressing change - sterile technique required',
    location: 'Surgical Ward - Room 104',
    priority: 'normal',
    status: 'pending',
    assignedBy: 'Dr. Ngozi Ibe',
    dueTime: '11:00 AM'
  },
  {
    id: '3',
    patient: 'Fatima Abubakar',
    patientId: 'PT-2024-0891',
    time: '11:00 AM',
    taskType: 'assessment',
    description: 'Post-operative assessment and vital signs monitoring',
    location: 'ICU - Bed 3',
    priority: 'high',
    status: 'in-progress',
    assignedBy: 'Dr. Ibrahim Mohammed',
    dueTime: '11:30 AM'
  },
  {
    id: '4',
    patient: 'Blessing Johnson',
    patientId: 'PT-2024-0345',
    time: '01:00 PM',
    taskType: 'monitoring',
    description: 'Hourly vital signs monitoring and fluid balance',
    location: 'ICU - Bed 5',
    priority: 'urgent',
    status: 'pending',
    assignedBy: 'Dr. Chukwuma Nnamdi',
    dueTime: '02:00 PM'
  },
  {
    id: '5',
    patient: 'Adewale Ogunlade',
    patientId: 'PT-2024-0678',
    time: '02:30 PM',
    taskType: 'medication',
    description: 'IV antibiotic administration - Ceftriaxone 1g',
    location: 'Ward A - Room 301',
    priority: 'high',
    status: 'pending',
    assignedBy: 'Dr. Funke Adeleke',
    dueTime: '03:00 PM'
  }
];

interface ClinicalSupportProps {
  onNavigateToChat?: () => void;
}

export function ClinicalSupport({ onNavigateToChat }: ClinicalSupportProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('all');
  const [selectedTask, setSelectedTask] = useState<any>(null);
  const [selectedTaskForDetails, setSelectedTaskForDetails] = useState<ClinicalTask | null>(null);
  const [selectedTaskForNotes, setSelectedTaskForNotes] = useState<ClinicalTask | null>(null);
  const [showStartModal, setShowStartModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showNotesModal, setShowNotesModal] = useState(false);

  const filteredTasks = mockClinicalTasks.filter(task => {
    const matchesSearch = 
      task.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.patientId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTab = 
      selectedTab === 'all' ||
      (selectedTab === 'pending' && task.status === 'pending') ||
      (selectedTab === 'in-progress' && task.status === 'in-progress') ||
      (selectedTab === 'completed' && task.status === 'completed');

    return matchesSearch && matchesTab;
  });

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'medication':
        return Syringe;
      case 'procedure':
        return Heart;
      case 'assessment':
        return FileText;
      case 'monitoring':
        return Activity;
      default:
        return Heart;
    }
  };

  const getTaskColor = (type: string) => {
    switch (type) {
      case 'medication':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300';
      case 'procedure':
        return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300';
      case 'assessment':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
      case 'monitoring':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-500 text-white';
      case 'high':
        return 'bg-orange-500 text-white';
      default:
        return 'bg-blue-500 text-white';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-500 text-white">Completed</Badge>;
      case 'in-progress':
        return <Badge className="bg-blue-500 text-white">In Progress</Badge>;
      default:
        return <Badge variant="outline">Pending</Badge>;
    }
  };

  const handleStartTask = (task: ClinicalTask) => {
    const taskData = {
      id: task.id,
      time: task.time,
      patient: task.patient,
      patientId: task.patientId,
      type: task.taskType as any,
      location: task.location,
      priority: task.priority,
      status: 'pending' as any,
      notes: task.description
    };
    setSelectedTask(taskData);
    setShowStartModal(true);
  };

  const handleCompleteTask = (taskId: string, data: any) => {
    console.log('Task completed:', taskId, data);
    toast.success('Task completed successfully');
  };

  const handleSaveNotes = (taskId: string, notes: string) => {
    console.log('Notes saved for task:', taskId, notes);
    toast.success('Clinical notes saved successfully');
  };

  const stats = {
    total: mockClinicalTasks.length,
    pending: mockClinicalTasks.filter(t => t.status === 'pending').length,
    inProgress: mockClinicalTasks.filter(t => t.status === 'in-progress').length,
    completed: mockClinicalTasks.filter(t => t.status === 'completed').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <Heart className="h-6 w-6 text-primary" />
          Clinical Support
        </h2>
        <p className="text-muted-foreground mt-1">
          Doctor-assigned tasks and clinical procedures
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-blue-700 dark:text-blue-300">{stats.total}</p>
              <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">Total Tasks</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-amber-700 dark:text-amber-300">{stats.pending}</p>
              <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">Pending</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-purple-700 dark:text-purple-300">{stats.inProgress}</p>
              <p className="text-sm text-purple-600 dark:text-purple-400 mt-1">In Progress</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/50 dark:to-emerald-900/30">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-emerald-700 dark:text-emerald-300">{stats.completed}</p>
              <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-1">Completed</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Clinical Tasks</CardTitle>
              <CardDescription>Doctor-assigned clinical procedures and monitoring</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>

          {/* Search */}
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by patient name, ID, or task..."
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
              <TabsTrigger value="pending">Pending ({stats.pending})</TabsTrigger>
              <TabsTrigger value="in-progress">In Progress ({stats.inProgress})</TabsTrigger>
              <TabsTrigger value="completed">Completed ({stats.completed})</TabsTrigger>
            </TabsList>

            <TabsContent value={selectedTab} className="mt-6">
              <div className="space-y-4">
                {filteredTasks.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                    <p className="text-muted-foreground">No clinical tasks found</p>
                  </div>
                ) : (
                  filteredTasks.map((task) => {
                    const TaskIcon = getTaskIcon(task.taskType);
                    return (
                      <div
                        key={task.id}
                        className="flex items-start gap-4 p-4 border-2 rounded-lg hover:bg-muted/50 transition-colors"
                      >
                        <Avatar className="h-14 w-14 border-2 border-primary/20">
                          <AvatarImage src={getPatientImage(task.patient)} />
                          <AvatarFallback>
                            {task.patient.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold">{task.patient}</h4>
                                <Badge variant="outline" className={getTaskColor(task.taskType)}>
                                  <TaskIcon className="h-3 w-3 mr-1" />
                                  {task.taskType}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{task.patientId}</p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <Badge className={getPriorityColor(task.priority)}>
                                {task.priority}
                              </Badge>
                              {getStatusBadge(task.status)}
                            </div>
                          </div>

                          <p className="text-sm">{task.description}</p>

                          <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              <span>Due: {task.dueTime}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="h-4 w-4" />
                              <span>{task.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4" />
                              <span>{task.assignedBy}</span>
                            </div>
                          </div>

                          <div className="flex gap-2 pt-2">
                            {task.status === 'pending' && (
                              <>
                                <Button 
                                  size="sm" 
                                  className="bg-blue-600 hover:bg-blue-700"
                                  onClick={() => handleStartTask(task)}
                                >
                                  Start Task
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedTaskForDetails(task);
                                    setShowDetailsModal(true);
                                  }}
                                >
                                  View Details
                                </Button>
                              </>
                            )}
                            {task.status === 'in-progress' && (
                              <>
                                <Button 
                                  size="sm" 
                                  className="bg-green-600 hover:bg-green-700"
                                  onClick={() => {
                                    toast.success('Task marked as complete');
                                  }}
                                >
                                  <CheckCircle className="h-4 w-4 mr-1" />
                                  Complete
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedTaskForNotes(task);
                                    setShowNotesModal(true);
                                  }}
                                >
                                  Add Notes
                                </Button>
                              </>
                            )}
                            {task.status === 'completed' && (
                              <Button size="sm" variant="outline">
                                View Report
                              </Button>
                            )}
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => {
                                if (onNavigateToChat) {
                                  onNavigateToChat();
                                  toast.info('Opening internal chat...');
                                }
                              }}
                            >
                              <MessageSquare className="h-4 w-4 mr-1" />
                              Contact Doctor
                            </Button>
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

      <StartTaskModal
        open={showStartModal}
        onClose={() => setShowStartModal(false)}
        task={selectedTask}
        onComplete={handleCompleteTask}
      />

      {/* Task Details Modal */}
      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Task Details</DialogTitle>
            <DialogDescription>Complete task information</DialogDescription>
          </DialogHeader>

          {selectedTaskForDetails && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Patient</p>
                  <p className="font-semibold">{selectedTaskForDetails.patient}</p>
                  <p className="text-sm text-muted-foreground">{selectedTaskForDetails.patientId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Task Type</p>
                  <p className="font-semibold capitalize">{selectedTaskForDetails.taskType}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-semibold">{selectedTaskForDetails.location}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Due Time</p>
                  <p className="font-semibold">{selectedTaskForDetails.dueTime}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Priority</p>
                  <Badge className={getPriorityColor(selectedTaskForDetails.priority)}>
                    {selectedTaskForDetails.priority}
                  </Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <div className="mt-1">{getStatusBadge(selectedTaskForDetails.status)}</div>
                </div>
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Description</p>
                <p>{selectedTaskForDetails.description}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Assigned By</p>
                <p className="font-semibold">{selectedTaskForDetails.assignedBy}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AddNotesModal
        open={showNotesModal}
        onClose={() => setShowNotesModal(false)}
        task={selectedTaskForNotes ? {
          id: selectedTaskForNotes.id,
          patient: selectedTaskForNotes.patient,
          patientId: selectedTaskForNotes.patientId,
          taskType: selectedTaskForNotes.taskType,
          description: selectedTaskForNotes.description
        } : null}
        onSaveNotes={handleSaveNotes}
      />
    </div>
  );
}
