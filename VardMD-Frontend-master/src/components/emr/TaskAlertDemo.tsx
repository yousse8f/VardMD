import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { 
  TaskAlertSystem, 
  getTaskStatusBadge, 
  getTaskTimeDisplay, 
  getTaskCardBorderClass,
  type Task,
  type TaskStatus 
} from "./TaskAlertSystem";
import { Clock, Play, RefreshCw } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function TaskAlertDemo() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  // Initialize demo tasks with realistic timing
  const initializeTasks = () => {
    const now = new Date();
    
    // Create tasks at different time intervals for demonstration
    const demoTasks: Task[] = [
      {
        id: 'DEMO001',
        title: 'BP Monitoring - John Doe',
        dueTime: new Date(now.getTime() + 2 * 60 * 1000).toISOString(), // 2 minutes from now
        status: 'upcoming',
        priority: 'high',
        patientName: 'John Doe',
        type: 'Vitals Check'
      },
      {
        id: 'DEMO002',
        title: 'Medication Administration - Jane Smith',
        dueTime: new Date(now.getTime() + 5 * 60 * 1000).toISOString(), // 5 minutes from now
        status: 'upcoming',
        priority: 'high',
        patientName: 'Jane Smith',
        type: 'Medication'
      },
      {
        id: 'DEMO003',
        title: 'Lab Review - Ibrahim Yusuf',
        dueTime: new Date(now.getTime() + 15 * 60 * 1000).toISOString(), // 15 minutes from now
        status: 'upcoming',
        priority: 'medium',
        patientName: 'Ibrahim Yusuf',
        type: 'Lab Review'
      },
      {
        id: 'DEMO004',
        title: 'Follow-up Call - Adaeze Nwosu',
        dueTime: new Date(now.getTime() - 3 * 60 * 1000).toISOString(), // 3 minutes ago (overdue)
        status: 'past-due',
        priority: 'high',
        patientName: 'Adaeze Nwosu',
        type: 'Follow-up'
      },
      {
        id: 'DEMO005',
        title: 'Wound Dressing - Chiamaka Obi',
        dueTime: new Date(now.getTime() + 1 * 60 * 1000).toISOString(), // 1 minute from now (will be due soon)
        status: 'upcoming',
        priority: 'high',
        patientName: 'Chiamaka Obi',
        type: 'Procedure'
      },
      {
        id: 'DEMO006',
        title: 'Discharge Planning - Musa Abdullahi',
        dueTime: new Date(now.getTime() + 45 * 60 * 1000).toISOString(), // 45 minutes from now
        status: 'upcoming',
        priority: 'low',
        patientName: 'Musa Abdullahi',
        type: 'Admin'
      },
    ];

    setTasks(demoTasks);
    toast.success('Task Alert Demo initialized with 6 test tasks');
  };

  const handleTaskUpdate = (taskId: string, newStatus: TaskStatus) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  const handleCompleteTask = (taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: 'completed' as TaskStatus } : task
      )
    );
    toast.success('Task marked as completed');
  };

  const handleStart = () => {
    initializeTasks();
    setIsRunning(true);
  };

  const handleReset = () => {
    setTasks([]);
    setIsRunning(false);
    toast.info('Demo reset');
  };

  // Get task counts by status
  const taskCounts = {
    total: tasks.length,
    upcoming: tasks.filter(t => t.status === 'upcoming').length,
    due: tasks.filter(t => t.status === 'due').length,
    pastDue: tasks.filter(t => t.status === 'past-due').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  };

  return (
    <div className="space-y-6 p-6">
      {/* Task Alert System - invisible but handles all alerts */}
      {isRunning && (
        <TaskAlertSystem tasks={tasks} onTaskUpdate={handleTaskUpdate} />
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Task Alert System Demo</h2>
          <p className="text-muted-foreground mt-1">
            Real-time task alerts with visual and audio notifications
          </p>
        </div>
        <div className="flex gap-2">
          {!isRunning ? (
            <Button onClick={handleStart} className="bg-blue-600 hover:bg-blue-700">
              <Play className="h-4 w-4 mr-2" />
              Start Demo
            </Button>
          ) : (
            <Button onClick={handleReset} variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset Demo
            </Button>
          )}
        </div>
      </div>

      {/* Summary Stats */}
      {isRunning && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30 rounded-2xl">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-sm text-blue-600 dark:text-blue-400">Total Tasks</span>
              </div>
              <p className="text-4xl font-bold text-foreground">{taskCounts.total}</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30 rounded-2xl">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span className="text-sm text-amber-600 dark:text-amber-400">Upcoming</span>
              </div>
              <p className="text-4xl font-bold text-foreground">{taskCounts.upcoming}</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-orange-200 dark:border-orange-800 bg-gradient-to-br from-orange-50 to-orange-100/50 dark:from-orange-950/50 dark:to-orange-900/30 rounded-2xl">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-orange-600 dark:text-orange-400 animate-pulse" />
                <span className="text-sm text-orange-600 dark:text-orange-400">Due Now</span>
              </div>
              <p className="text-4xl font-bold text-foreground">{taskCounts.due}</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-red-200 dark:border-red-800 bg-gradient-to-br from-red-50 to-red-100/50 dark:from-red-950/50 dark:to-red-900/30 rounded-2xl">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-red-600 dark:text-red-400" />
                <span className="text-sm text-red-600 dark:text-red-400">Past Due</span>
              </div>
              <p className="text-4xl font-bold text-foreground">{taskCounts.pastDue}</p>
            </CardContent>
          </Card>

          <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/50 dark:to-emerald-900/30 rounded-2xl">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm text-emerald-600 dark:text-emerald-400">Completed</span>
              </div>
              <p className="text-4xl font-bold text-foreground">{taskCounts.completed}</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Task List */}
      {isRunning && tasks.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Active Tasks</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tasks.map((task) => {
              const timeDisplay = getTaskTimeDisplay(task);
              return (
                <Card key={task.id} className={getTaskCardBorderClass(task)}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-base">{task.title}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">
                          {task.patientName && `Patient: ${task.patientName}`}
                        </p>
                      </div>
                      {getTaskStatusBadge(task)}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Type:</span>
                      <Badge variant="outline">{task.type}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Priority:</span>
                      <Badge variant={task.priority === 'high' ? 'destructive' : 'default'}>
                        {task.priority.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Time:</span>
                      <span className={timeDisplay.className}>
                        {timeDisplay.text}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Due Time:</span>
                      <span className="font-mono text-xs">
                        {new Date(task.dueTime).toLocaleTimeString('en-NG', {
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    {task.status !== 'completed' && (
                      <Button
                        onClick={() => handleCompleteTask(task.id)}
                        className="w-full mt-2"
                        size="sm"
                      >
                        Mark as Completed
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Instructions */}
      {!isRunning && (
        <Card className="border-2 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle>How to Test the Task Alert System</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h4 className="font-semibold">Alert Types:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li><strong className="text-amber-600">Upcoming (Yellow):</strong> Tasks due in 30-60 minutes</li>
                <li><strong className="text-orange-600">Due Now (Orange):</strong> Tasks due in 0-5 minutes - Blinking border + Sound alert</li>
                <li><strong className="text-red-600">Past Due (Red):</strong> Overdue tasks - Red badge + Persistent notification + Sound</li>
                <li><strong className="text-emerald-600">Completed (Green):</strong> Finished tasks</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">What Happens When You Click "Start Demo":</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                <li>6 test tasks are created with different due times</li>
                <li>One task is already overdue (will show red alert)</li>
                <li>One task will become due in 1-2 minutes (watch it turn orange with blinking border)</li>
                <li>Sound alerts will play when tasks become due or overdue</li>
                <li>Toast notifications will appear at status changes</li>
                <li>Tasks automatically update every minute</li>
              </ul>
            </div>
            <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
              <p className="text-sm">
                <strong>Note:</strong> Keep this page open for 2-3 minutes to see the alerts in action. 
                Watch as the "Wound Dressing" task changes from yellow to orange (blinking) when it becomes due!
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
