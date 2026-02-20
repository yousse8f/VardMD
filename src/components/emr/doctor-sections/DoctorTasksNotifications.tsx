import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Checkbox } from "../../ui/checkbox";
import { Separator } from "../../ui/separator";
import {
  Bell,
  CheckCircle,
  Clock,
  AlertCircle,
  FileText,
  Users,
  Pill,
  FlaskConical,
  Calendar,
  MessageSquare,
  TrendingUp,
  Search,
  Filter,
  X,
  Plus
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { getPatientImage } from "../../../utils/patientImages";
import { NewTaskModal } from "../modals/NewTaskModal";
import { 
  TaskAlertSystem, 
  getTaskStatusBadge, 
  getTaskTimeDisplay, 
  getTaskCardBorderClass,
  type Task as AlertTask,
  type TaskStatus 
} from "../TaskAlertSystem";

interface Task {
  id: string;
  title: string;
  description: string;
  type: 'follow-up' | 'review' | 'prescription' | 'lab-review' | 'consultation' | 'admin';
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in-progress' | 'completed';
  dueDate: string;
  patientName?: string;
  patientId?: string;
  createdDate: string;
  assignedBy?: string;
}

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'urgent';
  category: 'lab-result' | 'appointment' | 'prescription' | 'patient-message' | 'system' | 'emergency';
  timestamp: string;
  read: boolean;
  actionRequired: boolean;
  patientName?: string;
  patientId?: string;
  actionLink?: string;
}

const mockTasks: Task[] = [
  {
    id: 'TASK001',
    title: 'Review Lab Results - Adaeze Nwosu',
    description: 'CBC results show low hemoglobin levels. Review and follow up with patient.',
    type: 'lab-review',
    priority: 'high',
    status: 'pending',
    dueDate: '2025-10-15',
    patientName: 'Adaeze Nwosu',
    patientId: 'PT-2024-0234',
    createdDate: '2025-10-15T11:30:00',
    assignedBy: 'Lab Department'
  },
  {
    id: 'TASK002',
    title: 'Follow-up Call - Ibrahim Yusuf',
    description: 'Check on patient progress after starting antibiotics for URTI.',
    type: 'follow-up',
    priority: 'medium',
    status: 'pending',
    dueDate: '2025-10-16',
    patientName: 'Ibrahim Yusuf',
    patientId: 'PT-2024-0123',
    createdDate: '2025-10-14T16:00:00'
  },
  {
    id: 'TASK003',
    title: 'Renew Prescription - Chiamaka Okafor',
    description: 'Patient requesting refill for migraine medication.',
    type: 'prescription',
    priority: 'medium',
    status: 'in-progress',
    dueDate: '2025-10-15',
    patientName: 'Chiamaka Okafor',
    patientId: 'PT-2024-0891',
    createdDate: '2025-10-15T09:00:00'
  },
  {
    id: 'TASK004',
    title: 'Complete Monthly Report',
    description: 'Submit monthly patient consultation summary to administration.',
    type: 'admin',
    priority: 'low',
    status: 'pending',
    dueDate: '2025-10-31',
    createdDate: '2025-10-01T08:00:00',
    assignedBy: 'Administration'
  },
  {
    id: 'TASK005',
    title: 'Review Discharge Summary',
    description: 'Review and approve discharge summary for patient Musa Abdullahi.',
    type: 'review',
    priority: 'high',
    status: 'pending',
    dueDate: '2025-10-15',
    patientName: 'Musa Abdullahi',
    patientId: 'PT-2024-0567',
    createdDate: '2025-10-15T13:00:00'
  }
];

const mockNotifications: Notification[] = [
  {
    id: 'NOTIF001',
    title: 'Critical Lab Result',
    message: 'Patient Chukwuemeka Okonkwo has critically low potassium levels (2.8 mmol/L). Immediate attention required.',
    type: 'urgent',
    category: 'lab-result',
    timestamp: '2025-10-15T14:45:00',
    read: false,
    actionRequired: true,
    patientName: 'Chukwuemeka Okonkwo',
    patientId: 'PT-2024-0456'
  },
  {
    id: 'NOTIF002',
    title: 'New Patient Message',
    message: 'Fatima Abubakar: "The rash is getting better but still experiencing some itching. Should I continue the cream?"',
    type: 'info',
    category: 'patient-message',
    timestamp: '2025-10-15T14:30:00',
    read: false,
    actionRequired: true,
    patientName: 'Fatima Abubakar',
    patientId: 'PT-2024-0891'
  },
  {
    id: 'NOTIF003',
    title: 'Appointment Reminder',
    message: 'Telemedicine consultation with Chidinma Eze starts in 30 minutes (3:00 PM).',
    type: 'warning',
    category: 'appointment',
    timestamp: '2025-10-15T14:25:00',
    read: false,
    actionRequired: true,
    patientName: 'Chidinma Eze',
    patientId: 'PT-2024-0234'
  },
  {
    id: 'NOTIF004',
    title: 'Prescription Dispensed',
    message: 'Prescription RX-2025-10-002 for Ibrahim Yusuf has been dispensed by the pharmacy.',
    type: 'success',
    category: 'prescription',
    timestamp: '2025-10-14T16:30:00',
    read: true,
    actionRequired: false,
    patientName: 'Ibrahim Yusuf',
    patientId: 'PT-2024-0123'
  },
  {
    id: 'NOTIF005',
    title: 'System Maintenance',
    message: 'Scheduled system maintenance tonight from 11 PM to 2 AM. EMR system will be unavailable.',
    type: 'info',
    category: 'system',
    timestamp: '2025-10-15T10:00:00',
    read: true,
    actionRequired: false
  },
  {
    id: 'NOTIF006',
    title: 'Emergency Patient Arrival',
    message: 'New emergency patient in Bay 1 with chest pain and difficulty breathing. Triage: Critical.',
    type: 'urgent',
    category: 'emergency',
    timestamp: '2025-10-15T14:23:00',
    read: false,
    actionRequired: true
  }
];

export function DoctorTasksNotifications() {
  const [searchQuery, setSearchQuery] = useState('');
  const [taskFilter, setTaskFilter] = useState<string>('all');
  const [notificationFilter, setNotificationFilter] = useState<string>('all');
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);

  const filterTasks = (tasksToFilter: Task[]) => {
    let filtered = tasksToFilter;

    if (taskFilter !== 'all') {
      if (taskFilter === 'overdue') {
        const today = new Date().toISOString().split('T')[0];
        filtered = filtered.filter(task => 
          task.status !== 'completed' && task.dueDate < today
        );
      } else {
        filtered = filtered.filter(task => task.status === taskFilter);
      }
    }

    if (searchQuery) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.patientName?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filterNotifications = (notifsToFilter: Notification[]) => {
    let filtered = notifsToFilter;

    if (notificationFilter === 'unread') {
      filtered = filtered.filter(n => !n.read);
    } else if (notificationFilter === 'action-required') {
      filtered = filtered.filter(n => n.actionRequired);
    } else if (notificationFilter !== 'all') {
      filtered = filtered.filter(n => n.category === notificationFilter);
    }

    if (searchQuery) {
      filtered = filtered.filter(notif =>
        notif.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        notif.message.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const handleMarkTaskComplete = (taskId: string) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, status: 'completed' as const } : task
    ));
    toast.success('Task marked as completed');
  };

  const handleMarkNotificationRead = (notifId: string) => {
    setNotifications(notifications.map(notif =>
      notif.id === notifId ? { ...notif, read: true } : notif
    ));
  };

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
    toast.success('All notifications marked as read');
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
    toast.success('Task deleted');
  };

  const getPriorityBadge = (priority: string) => {
    const configs = {
      high: 'bg-red-500 hover:bg-red-600 text-white',
      medium: 'bg-orange-500 hover:bg-orange-600 text-white',
      low: 'bg-blue-500 hover:bg-blue-600 text-white'
    };
    return (
      <Badge className={configs[priority as keyof typeof configs]}>
        {priority.toUpperCase()}
      </Badge>
    );
  };

  const getTaskTypeIcon = (type: string) => {
    const icons = {
      'follow-up': Users,
      'review': FileText,
      'prescription': Pill,
      'lab-review': FlaskConical,
      'consultation': MessageSquare,
      'admin': TrendingUp
    };
    return icons[type as keyof typeof icons] || FileText;
  };

  const getNotificationIcon = (type: string, category: string) => {
    if (type === 'urgent') return AlertCircle;
    
    const icons = {
      'lab-result': FlaskConical,
      'appointment': Calendar,
      'prescription': Pill,
      'patient-message': MessageSquare,
      'system': Bell,
      'emergency': AlertCircle
    };
    return icons[category as keyof typeof icons] || Bell;
  };

  const getNotificationStyle = (type: string) => {
    const styles = {
      urgent: 'border-l-4 border-l-red-500 bg-red-50 dark:bg-red-950/20',
      warning: 'border-l-4 border-l-orange-500 bg-orange-50 dark:bg-orange-950/20',
      success: 'border-l-4 border-l-green-500 bg-green-50 dark:bg-green-950/20',
      info: 'border-l-4 border-l-blue-500'
    };
    return styles[type as keyof typeof styles] || '';
  };

  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const unreadNotifications = notifications.filter(n => !n.read);
  const actionRequiredNotifications = notifications.filter(n => n.actionRequired && !n.read);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <Bell className="h-6 w-6 text-primary" />
          Tasks & Notifications
        </h2>
        <p className="text-muted-foreground mt-1">
          Manage your tasks and stay updated
        </p>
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
              {tasks.length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">All tasks</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="text-sm text-amber-600 dark:text-amber-400">Waiting</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {pendingTasks.length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Pending tasks</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              <span className="text-sm text-purple-600 dark:text-purple-400">In Progress</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {tasks.filter(t => t.status === 'in-progress').length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Active tasks</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/50 dark:to-emerald-900/30 rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-sm text-emerald-600 dark:text-emerald-400">Completed</span>
            </div>
            <p className="text-4xl font-bold text-foreground">
              {tasks.filter(t => t.status === 'completed').length}
            </p>
            <p className="text-sm text-muted-foreground mt-1">Today</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search tasks and notifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="tasks" className="space-y-4">
        <TabsList className="grid w-full md:w-[400px] grid-cols-2">
          <TabsTrigger value="tasks" className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            Tasks ({tasks.length})
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notifications ({unreadNotifications.length})
          </TabsTrigger>
        </TabsList>

        {/* Tasks Tab */}
        <TabsContent value="tasks" className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <Select value={taskFilter} onValueChange={setTaskFilter}>
              <SelectTrigger className="w-[200px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter tasks" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tasks</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={() => setShowNewTaskModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              New Task
            </Button>
          </div>

          <div className="space-y-3">
            {filterTasks(tasks).map((task) => {
              const TypeIcon = getTaskTypeIcon(task.type);
              const isOverdue = task.status !== 'completed' && task.dueDate < new Date().toISOString().split('T')[0];
              
              return (
                <Card key={task.id} className={`hover:shadow-md transition-shadow ${isOverdue ? 'border-red-300 dark:border-red-800' : ''}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <Checkbox
                        checked={task.status === 'completed'}
                        onCheckedChange={() => handleMarkTaskComplete(task.id)}
                        className="mt-1"
                      />
                      
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className={`font-semibold ${task.status === 'completed' ? 'line-through text-muted-foreground' : ''}`}>
                                {task.title}
                              </h4>
                              {getPriorityBadge(task.priority)}
                              <Badge variant="outline" className="flex items-center gap-1">
                                <TypeIcon className="h-3 w-3" />
                                {task.type.replace('-', ' ')}
                              </Badge>
                              {isOverdue && (
                                <Badge variant="destructive" className="animate-pulse">
                                  Overdue
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">{task.description}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm flex-wrap">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-muted-foreground" />
                            <span className="text-muted-foreground">Due:</span>
                            <span className={isOverdue ? 'text-red-600 dark:text-red-400 font-medium' : ''}>
                              {new Date(task.dueDate).toLocaleDateString()}
                            </span>
                          </div>
                          {task.patientName && (
                            <div className="flex items-center gap-1">
                              <Users className="h-3 w-3 text-muted-foreground" />
                              <span>{task.patientName}</span>
                              {task.patientId && (
                                <span className="text-muted-foreground">({task.patientId})</span>
                              )}
                            </div>
                          )}
                          {task.assignedBy && (
                            <div className="text-muted-foreground">
                              Assigned by: {task.assignedBy}
                            </div>
                          )}
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteTask(task.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            {filterTasks(tasks).length === 0 && (
              <Card>
                <CardContent className="py-12 text-center">
                  <CheckCircle className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">No tasks match your criteria</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <Select value={notificationFilter} onValueChange={setNotificationFilter}>
              <SelectTrigger className="w-[200px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter notifications" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Notifications</SelectItem>
                <SelectItem value="unread">Unread</SelectItem>
                <SelectItem value="action-required">Action Required</SelectItem>
                <SelectItem value="lab-result">Lab Results</SelectItem>
                <SelectItem value="appointment">Appointments</SelectItem>
                <SelectItem value="prescription">Prescriptions</SelectItem>
                <SelectItem value="patient-message">Patient Messages</SelectItem>
                <SelectItem value="emergency">Emergency</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={handleMarkAllRead}>
              <CheckCircle className="h-4 w-4 mr-2" />
              Mark All Read
            </Button>
          </div>

          <div className="space-y-3">
            {filterNotifications(notifications).map((notif) => {
              const NotifIcon = getNotificationIcon(notif.type, notif.category);
              
              return (
                <Card 
                  key={notif.id} 
                  className={`${getNotificationStyle(notif.type)} ${!notif.read ? 'shadow-md' : 'opacity-75'} hover:shadow-lg transition-all cursor-pointer`}
                  onClick={() => handleMarkNotificationRead(notif.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-full ${
                        notif.type === 'urgent' ? 'bg-red-100 dark:bg-red-950/30' :
                        notif.type === 'warning' ? 'bg-orange-100 dark:bg-orange-950/30' :
                        notif.type === 'success' ? 'bg-green-100 dark:bg-green-950/30' :
                        'bg-blue-100 dark:bg-blue-950/30'
                      }`}>
                        <NotifIcon className={`h-5 w-5 ${
                          notif.type === 'urgent' ? 'text-red-600 dark:text-red-400' :
                          notif.type === 'warning' ? 'text-orange-600 dark:text-orange-400' :
                          notif.type === 'success' ? 'text-green-600 dark:text-green-400' :
                          'text-blue-600 dark:text-blue-400'
                        }`} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <h4 className="font-semibold">{notif.title}</h4>
                              {!notif.read && (
                                <Badge className="bg-blue-500">New</Badge>
                              )}
                              {notif.actionRequired && (
                                <Badge variant="destructive">Action Required</Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{notif.message}</p>
                            
                            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground flex-wrap">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {new Date(notif.timestamp).toLocaleString()}
                              </div>
                              {notif.patientName && (
                                <div className="flex items-center gap-1">
                                  <Users className="h-3 w-3" />
                                  {notif.patientName} ({notif.patientId})
                                </div>
                              )}
                            </div>
                          </div>

                          {!notif.read && (
                            <div className="h-2 w-2 bg-blue-500 rounded-full shrink-0" />
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            {filterNotifications(notifications).length === 0 && (
              <Card>
                <CardContent className="py-12 text-center">
                  <Bell className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">No notifications match your criteria</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>

      {/* New Task Modal */}
      {showNewTaskModal && (
        <NewTaskModal
          onClose={() => setShowNewTaskModal(false)}
          onSubmit={(taskData) => {
            const newTask: Task = {
              id: `TASK${Date.now()}`,
              ...taskData
            };
            setTasks([...tasks, newTask]);
            setShowNewTaskModal(false);
            toast.success('Task created successfully');
          }}
        />
      )}
    </div>
  );
}
