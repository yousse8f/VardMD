import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Separator } from "../../ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "../../ui/dialog";
import { Textarea } from "../../ui/textarea";
import { 
  Bell,
  Search,
  Filter,
  Clock,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  FileText,
  User,
  Calendar,
  Trash2,
  Check,
  X
} from "lucide-react";
import { getPatientImage } from "../../../utils/patientImages";
import { AddTaskModal } from "./AddTaskModal";
import { toast } from "sonner@2.0.3";
import { 
  TaskAlertSystem, 
  getTaskStatusBadge, 
  getTaskTimeDisplay, 
  getTaskCardBorderClass,
  type Task as AlertTask,
  type TaskStatus 
} from "../TaskAlertSystem";

interface Notification {
  id: string;
  type: 'task' | 'alert' | 'message' | 'reminder' | 'system';
  title: string;
  message: string;
  sender?: string;
  timestamp: string;
  priority: 'high' | 'normal' | 'low';
  read: boolean;
  actionRequired?: boolean;
}

interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  dueTime: string;
  priority: 'high' | 'normal' | 'low';
  status: 'pending' | 'in-progress' | 'completed';
  assignedBy: string;
  category: 'clinical' | 'administrative' | 'documentation';
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'alert',
    title: 'Critical Patient Alert',
    message: 'Patient Chinedu Okoye (PT-2024-0891) vitals showing abnormal readings. Immediate attention required.',
    sender: 'Monitoring System',
    timestamp: '2 minutes ago',
    priority: 'high',
    read: false,
    actionRequired: true
  },
  {
    id: '2',
    type: 'task',
    title: 'Medication Due',
    message: 'Insulin injection due for patient Chidinma Eze (PT-2024-0234) at 10:00 AM',
    sender: 'Task Manager',
    timestamp: '15 minutes ago',
    priority: 'high',
    read: false,
    actionRequired: true
  },
  {
    id: '3',
    type: 'message',
    title: 'Message from Dr. Adeyemi',
    message: 'Please check on patient in Ward B Room 205 and report vital signs.',
    sender: 'Dr. Adeyemi Okonkwo',
    timestamp: '30 minutes ago',
    priority: 'normal',
    read: false
  },
  {
    id: '4',
    type: 'reminder',
    title: 'Shift Handover Reminder',
    message: 'Your shift ends in 1 hour. Please prepare handover notes.',
    sender: 'System',
    timestamp: '1 hour ago',
    priority: 'normal',
    read: true
  },
  {
    id: '5',
    type: 'system',
    title: 'Lab Results Available',
    message: 'Lab results for patient Fatima Abubakar (PT-2024-0891) are now available for review.',
    sender: 'Lab Department',
    timestamp: '2 hours ago',
    priority: 'normal',
    read: true
  }
];

// Initialize tasks with current date/time for realistic alerts
const now = new Date();
const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Complete patient intake for new admissions',
    description: 'Process vitals and initial assessment for 3 new patients in Ward A',
    dueDate: new Date(now.getTime() + 45 * 60 * 1000).toISOString().split('T')[0],
    dueTime: new Date(now.getTime() + 45 * 60 * 1000).toISOString(),
    priority: 'high',
    status: 'pending',
    assignedBy: 'Nurse Supervisor',
    category: 'clinical'
  },
  {
    id: '2',
    title: 'Update patient care plans',
    description: 'Review and update care plans for patients in Ward B',
    dueDate: new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString().split('T')[0],
    dueTime: new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString(),
    priority: 'normal',
    status: 'in-progress',
    assignedBy: 'Head Nurse',
    category: 'documentation'
  },
  {
    id: '3',
    title: 'Medication inventory check',
    description: 'Verify medication stock levels and submit reorder request',
    dueDate: new Date(now.getTime() + 3 * 60 * 60 * 1000).toISOString().split('T')[0],
    dueTime: new Date(now.getTime() + 3 * 60 * 60 * 1000).toISOString(),
    priority: 'normal',
    status: 'pending',
    assignedBy: 'Pharmacy',
    category: 'administrative'
  },
  {
    id: '4',
    title: 'Patient education session',
    description: 'Conduct diabetes management education for patient in Room 301',
    dueDate: new Date(now.getTime() - 15 * 60 * 1000).toISOString().split('T')[0], // 15 min overdue
    dueTime: new Date(now.getTime() - 15 * 60 * 1000).toISOString(),
    priority: 'high',
    status: 'pending',
    assignedBy: 'Dr. Funke Adeleke',
    category: 'clinical'
  },
  {
    id: '5',
    title: 'Equipment maintenance log',
    description: 'Complete daily equipment check and maintenance log',
    dueDate: new Date(now.getTime() + 4 * 60 * 60 * 1000).toISOString().split('T')[0],
    dueTime: new Date(now.getTime() + 4 * 60 * 60 * 1000).toISOString(),
    priority: 'low',
    status: 'completed',
    assignedBy: 'Operations',
    category: 'administrative'
  }
];

export function TasksNotifications() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('all');
  const [notificationView, setNotificationView] = useState<'notifications' | 'tasks'>('notifications');
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [tasks, setTasks] = useState(mockTasks);
  const [showActionModal, setShowActionModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [actionNotes, setActionNotes] = useState('');
  const [showTaskDetailsModal, setShowTaskDetailsModal] = useState(false);
  const [selectedTaskForDetails, setSelectedTaskForDetails] = useState<Task | null>(null);

  // Convert tasks to AlertTask format for the alert system
  const convertToAlertTasks = (tasksArray: Task[]): AlertTask[] => {
    return tasksArray.map(task => ({
      id: task.id,
      title: task.title,
      dueTime: task.dueTime,
      status: task.status === 'pending' ? 'upcoming' as TaskStatus : 
              task.status === 'in-progress' ? 'upcoming' as TaskStatus : 
              'completed' as TaskStatus,
      priority: task.priority as 'low' | 'medium' | 'high',
      type: task.category
    }));
  };

  const handleTaskUpdate = (taskId: string, newStatus: TaskStatus) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: newStatus === 'completed' ? 'completed' : 'pending' } : task
      )
    );
  };

  const handleCompleteTask = (taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: 'completed' as const } : task
      )
    );
    toast.success('Task marked as completed');
  };

  const filteredNotifications = mockNotifications.filter(notification => {
    const matchesSearch = 
      notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTab = 
      selectedTab === 'all' ||
      (selectedTab === 'unread' && !notification.read) ||
      (selectedTab === 'high' && notification.priority === 'high');

    return matchesSearch && matchesTab;
  });

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = 
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTab = 
      selectedTab === 'all' ||
      (selectedTab === 'pending' && task.status === 'pending') ||
      (selectedTab === 'in-progress' && task.status === 'in-progress') ||
      (selectedTab === 'completed' && task.status === 'completed');

    return matchesSearch && matchesTab;
  });

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return AlertCircle;
      case 'task':
        return CheckCircle;
      case 'message':
        return MessageSquare;
      case 'reminder':
        return Clock;
      case 'system':
        return Bell;
      default:
        return Bell;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'alert':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
      case 'task':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
      case 'message':
        return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300';
      case 'reminder':
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300';
      case 'system':
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500 text-white';
      case 'normal':
        return 'bg-blue-500 text-white';
      case 'low':
        return 'bg-gray-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getTaskStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
      default:
        return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300';
    }
  };

  const markAsRead = (id: string) => {
    toast.success('Notification marked as read');
  };

  const deleteNotification = (id: string) => {
    toast.success('Notification deleted');
  };

  const handleTakeAction = () => {
    if (!actionNotes.trim()) {
      toast.error('Please provide action details');
      return;
    }
    toast.success('Action taken successfully');
    setShowActionModal(false);
    setActionNotes('');
    setSelectedNotification(null);
  };

  const handleConfirmDelete = () => {
    if (selectedNotification) {
      deleteNotification(selectedNotification.id);
      setShowDeleteModal(false);
      setSelectedNotification(null);
    }
  };

  const notificationStats = {
    total: mockNotifications.length,
    unread: mockNotifications.filter(n => !n.read).length,
    high: mockNotifications.filter(n => n.priority === 'high').length,
  };

  const taskStats = {
    total: mockTasks.length,
    pending: mockTasks.filter(t => t.status === 'pending').length,
    inProgress: mockTasks.filter(t => t.status === 'in-progress').length,
    completed: mockTasks.filter(t => t.status === 'completed').length,
  };

  return (
    <div className="space-y-6">
      {/* Task Alert System - invisible but handles all alerts */}
      <TaskAlertSystem tasks={convertToAlertTasks(tasks)} onTaskUpdate={handleTaskUpdate} />

      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          <Bell className="h-6 w-6 text-primary" />
          Tasks & Notifications
        </h2>
        <p className="text-muted-foreground mt-1">
          Manage your tasks and stay updated with notifications
        </p>
      </div>

      {/* View Toggle */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-2">
            <Button
              variant={notificationView === 'notifications' ? 'default' : 'outline'}
              onClick={() => setNotificationView('notifications')}
              className="flex-1"
            >
              <Bell className="h-4 w-4 mr-2" />
              Notifications ({notificationStats.unread})
            </Button>
            <Button
              variant={notificationView === 'tasks' ? 'default' : 'outline'}
              onClick={() => setNotificationView('tasks')}
              className="flex-1"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Tasks ({taskStats.pending})
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      {notificationView === 'notifications' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-blue-700 dark:text-blue-300">{notificationStats.total}</p>
                <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">Total</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-amber-700 dark:text-amber-300">{notificationStats.unread}</p>
                <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">Unread</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-red-200 dark:border-red-800 bg-gradient-to-br from-red-50 to-red-100/50 dark:from-red-950/50 dark:to-red-900/30">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-red-700 dark:text-red-300">{notificationStats.high}</p>
                <p className="text-sm text-red-600 dark:text-red-400 mt-1">High Priority</p>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-blue-700 dark:text-blue-300">{taskStats.total}</p>
                <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">Total Tasks</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-amber-700 dark:text-amber-300">{taskStats.pending}</p>
                <p className="text-sm text-amber-600 dark:text-amber-400 mt-1">Pending</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-purple-700 dark:text-purple-300">{taskStats.inProgress}</p>
                <p className="text-sm text-purple-600 dark:text-purple-400 mt-1">In Progress</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/50 dark:to-emerald-900/30">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-4xl font-bold text-emerald-700 dark:text-emerald-300">{taskStats.completed}</p>
                <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-1">Completed</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Content */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>{notificationView === 'notifications' ? 'Notifications' : 'My Tasks'}</CardTitle>
              <CardDescription>
                {notificationView === 'notifications' 
                  ? 'Stay updated with important alerts and messages'
                  : 'Track and manage your assigned tasks'}
              </CardDescription>
            </div>
            <div className="flex gap-2">
              {notificationView === 'notifications' ? (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => toast.success('All notifications marked as read')}
                >
                  <Check className="h-4 w-4 mr-2" />
                  Mark All Read
                </Button>
              ) : (
                <Button 
                  size="sm"
                  onClick={() => setShowAddTaskModal(true)}
                >
                  <Check className="h-4 w-4 mr-2" />
                  Add Task
                </Button>
              )}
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
              placeholder={`Search ${notificationView}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardHeader>

        <CardContent>
          {notificationView === 'notifications' ? (
            <Tabs value={selectedTab} onValueChange={setSelectedTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="all">All ({notificationStats.total})</TabsTrigger>
                <TabsTrigger value="unread">Unread ({notificationStats.unread})</TabsTrigger>
                <TabsTrigger value="high">High Priority ({notificationStats.high})</TabsTrigger>
              </TabsList>

              <TabsContent value={selectedTab} className="mt-6">
                <div className="space-y-3">
                  {filteredNotifications.length === 0 ? (
                    <div className="text-center py-12">
                      <Bell className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                      <p className="text-muted-foreground">No notifications</p>
                    </div>
                  ) : (
                    filteredNotifications.map((notification) => {
                      const NotificationIcon = getNotificationIcon(notification.type);
                      return (
                        <div
                          key={notification.id}
                          className={`p-4 border-2 rounded-lg transition-colors ${
                            !notification.read ? 'bg-blue-50/50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800' : 'hover:bg-muted/50'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg ${getNotificationColor(notification.type)}`}>
                              <NotificationIcon className="h-5 w-5" />
                            </div>

                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-1">
                                <div>
                                  <h4 className="font-semibold">{notification.title}</h4>
                                  <p className="text-sm text-muted-foreground">{notification.sender}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge className={getPriorityColor(notification.priority)}>
                                    {notification.priority}
                                  </Badge>
                                  {!notification.read && (
                                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                  )}
                                </div>
                              </div>

                              <p className="text-sm mb-2">{notification.message}</p>

                              <div className="flex items-center justify-between">
                                <span className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {notification.timestamp}
                                </span>

                                <div className="flex gap-2">
                                  {notification.actionRequired && (
                                    <Button 
                                      size="sm" 
                                      className="h-7"
                                      onClick={() => {
                                        setSelectedNotification(notification);
                                        setShowActionModal(true);
                                      }}
                                    >
                                      Take Action
                                    </Button>
                                  )}
                                  {!notification.read && (
                                    <Button 
                                      size="sm" 
                                      variant="outline" 
                                      className="h-7"
                                      onClick={() => markAsRead(notification.id)}
                                    >
                                      <Check className="h-3 w-3" />
                                    </Button>
                                  )}
                                  <Button 
                                    size="sm" 
                                    variant="outline" 
                                    className="h-7"
                                    onClick={() => {
                                      setSelectedNotification(notification);
                                      setShowDeleteModal(true);
                                    }}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </TabsContent>
            </Tabs>
          ) : (
            <Tabs value={selectedTab} onValueChange={setSelectedTab}>
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">All ({taskStats.total})</TabsTrigger>
                <TabsTrigger value="pending">Pending ({taskStats.pending})</TabsTrigger>
                <TabsTrigger value="in-progress">In Progress ({taskStats.inProgress})</TabsTrigger>
                <TabsTrigger value="completed">Completed ({taskStats.completed})</TabsTrigger>
              </TabsList>

              <TabsContent value={selectedTab} className="mt-6">
                <div className="space-y-3">
                  {filteredTasks.length === 0 ? (
                    <div className="text-center py-12">
                      <CheckCircle className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                      <p className="text-muted-foreground">No tasks</p>
                    </div>
                  ) : (
                    filteredTasks.map((task) => {
                      const alertTask = convertToAlertTasks([task])[0];
                      const timeDisplay = getTaskTimeDisplay(alertTask);
                      
                      return (
                        <div
                          key={task.id}
                          className={`p-4 border-2 rounded-lg hover:bg-muted/50 transition-colors ${getTaskCardBorderClass(alertTask)}`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold">{task.title}</h4>
                                {getTaskStatusBadge(alertTask)}
                              </div>
                              <p className="text-sm text-muted-foreground">{task.description}</p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <Badge className={getPriorityColor(task.priority)}>
                                {task.priority}
                              </Badge>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span className={timeDisplay.className}>{timeDisplay.text}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <User className="h-4 w-4" />
                              <span>{task.assignedBy}</span>
                            </div>
                            <Badge variant="outline">{task.category}</Badge>
                          </div>

                          <div className="flex gap-2">
                            {task.status !== 'completed' && (
                              <Button 
                                size="sm"
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() => handleCompleteTask(task.id)}
                              >
                                <CheckCircle className="h-4 w-4 mr-1" />
                                Complete Task
                              </Button>
                            )}
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => {
                                setSelectedTaskForDetails(task);
                                setShowTaskDetailsModal(true);
                              }}
                            >
                              View Details
                            </Button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
      </Card>

      <AddTaskModal
        open={showAddTaskModal}
        onClose={() => setShowAddTaskModal(false)}
        onTaskAdded={(task) => {
          console.log('New task added:', task);
        }}
      />

      {/* Take Action Modal */}
      <Dialog open={showActionModal} onOpenChange={setShowActionModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-blue-600" />
              Take Action
            </DialogTitle>
            <DialogDescription>
              Document the action taken for this notification
            </DialogDescription>
          </DialogHeader>

          {selectedNotification && (
            <div className="space-y-4">
              <Card className="bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800">
                <CardContent className="pt-4">
                  <h4 className="font-semibold mb-1">{selectedNotification.title}</h4>
                  <p className="text-sm text-muted-foreground">{selectedNotification.message}</p>
                </CardContent>
              </Card>

              <div className="space-y-2">
                <label className="text-sm font-medium">Action Taken</label>
                <Textarea
                  placeholder="Describe the action you took in response to this notification..."
                  value={actionNotes}
                  onChange={(e) => setActionNotes(e.target.value)}
                  rows={6}
                  className="resize-none"
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setShowActionModal(false);
                setActionNotes('');
                setSelectedNotification(null);
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleTakeAction} className="bg-blue-600 hover:bg-blue-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Confirm Action
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Task Details Modal */}
      <Dialog open={showTaskDetailsModal} onOpenChange={setShowTaskDetailsModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              Task Details
            </DialogTitle>
            <DialogDescription>
              Complete task information
            </DialogDescription>
          </DialogHeader>

          {selectedTaskForDetails && (
            <div className="space-y-4">
              <Card className="bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800">
                <CardContent className="pt-4">
                  <div className="flex items-center gap-2 mb-3">
                    <h4 className="font-semibold text-lg">{selectedTaskForDetails.title}</h4>
                    <Badge className={getPriorityColor(selectedTaskForDetails.priority)}>
                      {selectedTaskForDetails.priority}
                    </Badge>
                    <Badge className={getTaskStatusColor(selectedTaskForDetails.status)}>
                      {selectedTaskForDetails.status}
                    </Badge>
                  </div>
                  <p className="text-sm">{selectedTaskForDetails.description}</p>
                </CardContent>
              </Card>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground">Due Date</label>
                  <p className="font-semibold">{selectedTaskForDetails.dueDate}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Due Time</label>
                  <p className="font-semibold">{new Date(selectedTaskForDetails.dueTime).toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Assigned By</label>
                  <p className="font-semibold">{selectedTaskForDetails.assignedBy}</p>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Category</label>
                  <p className="font-semibold capitalize">{selectedTaskForDetails.category}</p>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setShowTaskDetailsModal(false);
                setSelectedTaskForDetails(null);
              }}
            >
              Close
            </Button>
            {selectedTaskForDetails && selectedTaskForDetails.status !== 'completed' && (
              <Button 
                onClick={() => {
                  handleCompleteTask(selectedTaskForDetails.id);
                  setShowTaskDetailsModal(false);
                  setSelectedTaskForDetails(null);
                }}
                className="bg-green-600 hover:bg-green-700"
              >
                <CheckCircle className="h-4 w-4 mr-2" />
                Mark Complete
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Modal */}
      <Dialog open={showDeleteModal} onOpenChange={setShowDeleteModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              Delete Notification
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this notification? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>

          {selectedNotification && (
            <Card className="bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800">
              <CardContent className="pt-4">
                <h4 className="font-semibold mb-1">{selectedNotification.title}</h4>
                <p className="text-sm text-muted-foreground">{selectedNotification.message}</p>
              </CardContent>
            </Card>
          )}

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setShowDeleteModal(false);
                setSelectedNotification(null);
              }}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleConfirmDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
