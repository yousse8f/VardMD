import { useEffect, useState } from "react";
import { Badge } from "../ui/badge";
import { Bell, Clock, AlertTriangle } from "lucide-react";
import { toast } from "sonner@2.0.3";

export type TaskStatus = 'upcoming' | 'due' | 'past-due' | 'completed';

export interface Task {
  id: string;
  title: string;
  dueTime: string; // ISO format
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high';
  patientName?: string;
  type?: string;
}

interface TaskAlertSystemProps {
  tasks: Task[];
  onTaskUpdate?: (taskId: string, status: TaskStatus) => void;
}

export function TaskAlertSystem({ tasks, onTaskUpdate }: TaskAlertSystemProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Update time every minute
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Check tasks and update statuses
    tasks.forEach((task) => {
      if (task.status === 'completed') return;

      const dueTime = new Date(task.dueTime);
      const now = currentTime;
      const diffMinutes = (dueTime.getTime() - now.getTime()) / (1000 * 60);

      let newStatus: TaskStatus = task.status;

      if (diffMinutes < 0) {
        newStatus = 'past-due';
      } else if (diffMinutes <= 5) {
        newStatus = 'due';
      } else if (diffMinutes <= 30) {
        newStatus = 'upcoming';
      }

      if (newStatus !== task.status && onTaskUpdate) {
        onTaskUpdate(task.id, newStatus);

        // Show notifications
        if (newStatus === 'due') {
          toast.warning(`⏰ Task Due Now: ${task.title}`, {
            description: task.patientName ? `Patient: ${task.patientName}` : undefined,
            duration: 5000,
          });
          
          // Play sound for critical tasks
          if (task.priority === 'high') {
            playAlertSound();
          }
        } else if (newStatus === 'past-due') {
          toast.error(`🔴 Task Past Due: ${task.title}`, {
            description: task.patientName ? `Patient: ${task.patientName}` : undefined,
            duration: 10000,
          });
          
          // Play sound for overdue tasks
          playAlertSound();
        }
      }
    });
  }, [currentTime, tasks, onTaskUpdate]);

  return null; // This component only manages alerts, no UI
}

export function getTaskStatusBadge(task: Task) {
  const configs = {
    'upcoming': {
      variant: 'default' as const,
      className: 'bg-amber-500 hover:bg-amber-600 text-white border-amber-600',
      icon: Clock,
      label: 'Due Soon'
    },
    'due': {
      variant: 'default' as const,
      className: 'bg-orange-500 hover:bg-orange-600 text-white border-orange-600 animate-pulse',
      icon: Bell,
      label: 'Due Now'
    },
    'past-due': {
      variant: 'destructive' as const,
      className: 'bg-red-600 hover:bg-red-700 text-white animate-pulse',
      icon: AlertTriangle,
      label: 'Overdue'
    },
    'completed': {
      variant: 'outline' as const,
      className: 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700',
      icon: Clock,
      label: 'Completed'
    }
  };

  const config = configs[task.status];
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className={config.className}>
      <Icon className="h-3 w-3 mr-1" />
      {config.label}
    </Badge>
  );
}

export function getTaskTimeDisplay(task: Task) {
  const dueTime = new Date(task.dueTime);
  const now = new Date();
  const diffMinutes = Math.round((dueTime.getTime() - now.getTime()) / (1000 * 60));

  if (task.status === 'completed') {
    return {
      text: 'Completed',
      className: 'text-emerald-600 dark:text-emerald-400'
    };
  }

  if (diffMinutes < 0) {
    const overdue = Math.abs(diffMinutes);
    return {
      text: `${overdue} min overdue`,
      className: 'text-red-600 dark:text-red-400 font-semibold'
    };
  } else if (diffMinutes <= 5) {
    return {
      text: `Due in ${diffMinutes} min`,
      className: 'text-orange-600 dark:text-orange-400 font-semibold animate-pulse'
    };
  } else if (diffMinutes <= 30) {
    return {
      text: `Due in ${diffMinutes} min`,
      className: 'text-amber-600 dark:text-amber-400'
    };
  } else if (diffMinutes <= 60) {
    return {
      text: `Due in ${Math.round(diffMinutes)} min`,
      className: 'text-muted-foreground'
    };
  } else {
    const hours = Math.floor(diffMinutes / 60);
    return {
      text: `Due in ${hours}h`,
      className: 'text-muted-foreground'
    };
  }
}

function playAlertSound() {
  // Create a simple beep sound using Web Audio API
  try {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  } catch (error) {
    console.error('Failed to play alert sound:', error);
  }
}

export function getTaskCardBorderClass(task: Task): string {
  if (task.status === 'past-due') {
    return 'border-2 border-red-500 dark:border-red-600 shadow-lg shadow-red-500/20';
  } else if (task.status === 'due') {
    return 'border-2 border-orange-500 dark:border-orange-600 shadow-lg shadow-orange-500/20 animate-pulse';
  } else if (task.status === 'upcoming') {
    return 'border-2 border-amber-400 dark:border-amber-600';
  }
  return 'border-2';
}
