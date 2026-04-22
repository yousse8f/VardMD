import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Separator } from "../../ui/separator";
import { Progress } from "../../ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { 
  Clock, 
  User, 
  MapPin,
  FileText,
  CheckCircle,
  AlertCircle,
  Activity,
  Calendar,
  ChevronLeft,
  Play,
  Pause,
  Check,
  XCircle
} from "lucide-react";
import { getPatientImage } from "../../../utils/patientImages";
import { toast } from "sonner@2.0.3";

// ============= TASK VIEW DETAILS INTERFACE =============
interface TaskViewDetailsProps {
  task: {
    id: string;
    title: string;
    description: string;
    dueDate: string;
    dueTime: string;
    priority: 'high' | 'normal' | 'low';
    status: 'pending' | 'in-progress' | 'completed';
    assignedBy: string;
    category: string;
    patient?: string;
    patientId?: string;
    location?: string;
    notes?: string;
  };
  onBack: () => void;
  onStartTask: (taskId: string) => void;
  onCompleteTask: (taskId: string) => void;
}

export function TaskViewDetails({ task, onBack, onStartTask, onCompleteTask }: TaskViewDetailsProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500 text-white';
      case 'normal': return 'bg-blue-500 text-white';
      case 'low': return 'bg-gray-500 text-white';
      default: return 'bg-gray-500 text-white';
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

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'clinical': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300';
      case 'administrative': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
      case 'documentation': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back to Tasks
        </Button>
        <div className="flex items-center gap-2">
          {task.status === 'pending' && (
            <Button onClick={() => onStartTask(task.id)} className="bg-blue-600 hover:bg-blue-700">
              <Play className="h-4 w-4 mr-2" />
              Start Task
            </Button>
          )}
          {task.status === 'in-progress' && (
            <Button onClick={() => onCompleteTask(task.id)} className="bg-green-600 hover:bg-green-700">
              <Check className="h-4 w-4 mr-2" />
              Complete Task
            </Button>
          )}
        </div>
      </div>

      {/* Task Overview Card */}
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                <h2 className="text-2xl font-semibold">{task.title}</h2>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {getStatusBadge(task.status)}
                <Badge className={getPriorityColor(task.priority)}>
                  {task.priority} Priority
                </Badge>
                <Badge variant="outline" className={getCategoryColor(task.category)}>
                  {task.category}
                </Badge>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Separator />
          
          {/* Description */}
          <div>
            <h4 className="font-semibold mb-2">Description</h4>
            <p className="text-muted-foreground">{task.description}</p>
          </div>

          <Separator />

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Due Date & Time */}
            <div className="space-y-2">
              <h4 className="font-semibold flex items-center gap-2">
                <Calendar className="h-4 w-4 text-blue-600" />
                Due Date & Time
              </h4>
              <div className="pl-6 space-y-1">
                <p className="text-sm">
                  <span className="text-muted-foreground">Date:</span> {task.dueDate}
                </p>
                <p className="text-sm">
                  <span className="text-muted-foreground">Time:</span> {task.dueTime}
                </p>
              </div>
            </div>

            {/* Assigned By */}
            <div className="space-y-2">
              <h4 className="font-semibold flex items-center gap-2">
                <User className="h-4 w-4 text-blue-600" />
                Assigned By
              </h4>
              <div className="pl-6">
                <p className="text-sm">{task.assignedBy}</p>
              </div>
            </div>

            {/* Patient Info */}
            {task.patient && (
              <div className="space-y-2">
                <h4 className="font-semibold flex items-center gap-2">
                  <User className="h-4 w-4 text-blue-600" />
                  Patient
                </h4>
                <div className="pl-6 space-y-1">
                  <p className="text-sm font-semibold">{task.patient}</p>
                  {task.patientId && (
                    <Badge variant="outline" className="text-xs">{task.patientId}</Badge>
                  )}
                </div>
              </div>
            )}

            {/* Location */}
            {task.location && (
              <div className="space-y-2">
                <h4 className="font-semibold flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  Location
                </h4>
                <div className="pl-6">
                  <p className="text-sm">{task.location}</p>
                </div>
              </div>
            )}
          </div>

          {/* Additional Notes */}
          {task.notes && (
            <>
              <Separator />
              <div>
                <h4 className="font-semibold mb-2">Additional Notes</h4>
                <div className="bg-amber-50 dark:bg-amber-950/30 p-3 rounded-lg border border-amber-200 dark:border-amber-800">
                  <p className="text-sm">{task.notes}</p>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-3">
          {task.status === 'pending' && (
            <Button onClick={() => onStartTask(task.id)} className="flex-1 bg-blue-600 hover:bg-blue-700">
              <Play className="h-4 w-4 mr-2" />
              Start Task
            </Button>
          )}
          {task.status === 'in-progress' && (
            <>
              <Button onClick={() => onCompleteTask(task.id)} className="flex-1 bg-green-600 hover:bg-green-700">
                <Check className="h-4 w-4 mr-2" />
                Mark Complete
              </Button>
              <Button variant="outline" className="flex-1">
                <Pause className="h-4 w-4 mr-2" />
                Pause Task
              </Button>
            </>
          )}
          {task.status === 'completed' && (
            <div className="flex items-center justify-center gap-2 text-green-600 flex-1 py-2">
              <CheckCircle className="h-5 w-5" />
              <span className="font-semibold">Task Completed</span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ============= TASK IN-PROGRESS INTERFACE =============
interface TaskInProgressProps {
  task: {
    id: string;
    title: string;
    description: string;
    dueTime: string;
    priority: 'high' | 'normal' | 'low';
    patient?: string;
    patientId?: string;
    location?: string;
    startTime?: string;
  };
  onBack: () => void;
  onComplete: (taskId: string, completionData: any) => void;
  onPause: (taskId: string) => void;
}

export function TaskInProgress({ task, onBack, onComplete, onPause }: TaskInProgressProps) {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [completionNotes, setCompletionNotes] = useState("");
  const [checklistItems, setChecklistItems] = useState([
    { id: 1, label: "Patient identified and verified", completed: false },
    { id: 2, label: "Equipment and supplies prepared", completed: false },
    { id: 3, label: "Procedure explained to patient", completed: false },
    { id: 4, label: "Vital signs checked", completed: false },
    { id: 5, label: "Documentation completed", completed: false },
  ]);

  const toggleChecklistItem = (id: number) => {
    setChecklistItems(items =>
      items.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const completedCount = checklistItems.filter(item => item.completed).length;
  const progress = (completedCount / checklistItems.length) * 100;

  const handleComplete = () => {
    if (completedCount < checklistItems.length) {
      toast.error("Please complete all checklist items before finishing");
      return;
    }

    const completionData = {
      completionNotes,
      checklistCompleted: checklistItems,
      completionTime: new Date().toISOString(),
      timeSpent: elapsedTime
    };

    onComplete(task.id, completionData);
    toast.success("Task completed successfully!");
  };

  const handlePause = () => {
    onPause(task.id);
    toast.info("Task paused");
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500 bg-red-50 dark:bg-red-950/30';
      case 'normal': return 'border-blue-500 bg-blue-50 dark:bg-blue-950/30';
      case 'low': return 'border-gray-500 bg-gray-50 dark:bg-gray-950/30';
      default: return 'border-gray-500 bg-gray-50 dark:bg-gray-950/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>
        <Badge className="bg-blue-500 text-white animate-pulse">
          <Activity className="h-3 w-3 mr-1" />
          In Progress
        </Badge>
      </div>

      {/* Task Header Card */}
      <Card className={`border-2 ${getPriorityColor(task.priority)}`}>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2 flex-1">
              <h2 className="text-xl font-semibold">{task.title}</h2>
              <p className="text-sm text-muted-foreground">{task.description}</p>
              {task.patient && (
                <div className="flex items-center gap-2 mt-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={getPatientImage(task.patient)} />
                    <AvatarFallback>{task.patient.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold">{task.patient}</p>
                    {task.patientId && (
                      <Badge variant="outline" className="text-xs">{task.patientId}</Badge>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="text-right space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Due: {task.dueTime}</span>
              </div>
              {task.location && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{task.location}</span>
                </div>
              )}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Task Progress</span>
            <span className="text-sm text-muted-foreground">
              {completedCount} of {checklistItems.length} completed
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Progress value={progress} className="h-3" />
          <p className="text-sm text-muted-foreground mt-2 text-center">
            {progress.toFixed(0)}% Complete
          </p>
        </CardContent>
      </Card>

      {/* Checklist */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-blue-600" />
            Task Checklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {checklistItems.map((item) => (
              <label
                key={item.id}
                className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  item.completed
                    ? 'bg-green-50 dark:bg-green-950/30 border-green-500'
                    : 'bg-background border-border hover:bg-muted/50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleChecklistItem(item.id)}
                  className="h-5 w-5 rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                <span className={`flex-1 ${item.completed ? 'line-through text-muted-foreground' : ''}`}>
                  {item.label}
                </span>
                {item.completed && (
                  <CheckCircle className="h-5 w-5 text-green-600" />
                )}
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Completion Notes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-blue-600" />
            Completion Notes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <textarea
            placeholder="Document any observations, complications, or additional notes about this task..."
            value={completionNotes}
            onChange={(e) => setCompletionNotes(e.target.value)}
            rows={6}
            className="w-full px-3 py-2 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-background"
          />
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          onClick={handlePause}
          variant="outline"
          className="flex-1"
        >
          <Pause className="h-4 w-4 mr-2" />
          Pause Task
        </Button>
        <Button
          onClick={handleComplete}
          className="flex-1 bg-green-600 hover:bg-green-700"
          disabled={completedCount < checklistItems.length}
        >
          <Check className="h-4 w-4 mr-2" />
          Complete Task
        </Button>
      </div>

      {completedCount < checklistItems.length && (
        <div className="flex items-center gap-2 p-4 bg-amber-50 dark:bg-amber-950/30 rounded-lg border border-amber-200 dark:border-amber-800">
          <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0" />
          <p className="text-sm text-amber-800 dark:text-amber-300">
            Please complete all checklist items before marking the task as complete
          </p>
        </div>
      )}
    </div>
  );
}
