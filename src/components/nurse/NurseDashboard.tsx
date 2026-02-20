import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { 
  Calendar, 
  Clock, 
  Users, 
  FileText, 
  MessageSquare, 
  Activity,
  AlertTriangle,
  CheckCircle,
  Heart,
  Thermometer,
  Stethoscope
} from "lucide-react";

export function NurseDashboard() {
  const patientQueue = [
    {
      id: 1,
      name: "Adebayo Ogundimu",
      time: "9:00 AM",
      doctor: "Dr. Adesanya",
      priority: "high",
      reason: "Chest pain evaluation",
      vitals: "pending"
    },
    {
      id: 2,
      name: "Fatima Abdullahi",
      time: "9:30 AM", 
      doctor: "Dr. Okafor",
      priority: "medium",
      reason: "Follow-up visit",
      vitals: "completed"
    },
    {
      id: 3,
      name: "Chukwuemeka Eze",
      time: "10:00 AM",
      doctor: "Dr. Adebayo", 
      priority: "low",
      reason: "Routine check-up",
      vitals: "pending"
    },
    {
      id: 4,
      name: "Aisha Mohammed",
      time: "10:30 AM",
      doctor: "Dr. Musa",
      priority: "medium", 
      reason: "Medication review",
      vitals: "in_progress"
    }
  ];

  const tasks = [
    {
      id: 1,
      task: "Review lab results for Patient #1234",
      patient: "Ngozi Okwu",
      priority: "high",
      dueTime: "9:15 AM",
      completed: false
    },
    {
      id: 2,
      task: "Administer medication to Patient #5678", 
      patient: "Yusuf Garba",
      priority: "medium",
      dueTime: "10:00 AM",
      completed: false
    },
    {
      id: 3,
      task: "Discharge instructions for Patient #9012",
      patient: "Funmi Adeyemi",
      priority: "low", 
      dueTime: "11:30 AM",
      completed: true
    }
  ];

  const stats = [
    {
      title: "Patients Today",
      value: "24",
      change: "6 completed",
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: "Pending Tasks",
      value: "8",
      change: "2 high priority",
      icon: FileText,
      color: "text-orange-600"
    },
    {
      title: "Vitals Taken",
      value: "18",
      change: "6 pending",
      icon: Activity,
      color: "text-green-600"
    },
    {
      title: "Messages",
      value: "12",
      change: "3 unread",
      icon: MessageSquare,
      color: "text-purple-600"
    }
  ];

  const alerts = [
    {
      id: 1,
      type: "urgent",
      message: "Patient Adebayo Ogundimu requires immediate vitals check",
      time: "5 min ago"
    },
    {
      id: 2,
      type: "medication",
      message: "Medication due for Patient Fatima Abdullahi",
      time: "10 min ago"
    },
    {
      id: 3,
      type: "labs",
      message: "Lab results available for Patient Chukwuemeka Eze",
      time: "15 min ago"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Good morning, Nurse Khadijah</h1>
          <p className="text-gray-600">You have 24 patients to care for today</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-2xl font-semibold">{stat.value}</p>
                      <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
                    </div>
                    <div className={`p-3 rounded-full bg-gray-50 ${stat.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Patient Queue */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="h-5 w-5" />
                    <span>Patient Queue</span>
                  </CardTitle>
                  <Button variant="outline" size="sm">
                    Refresh Queue
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {patientQueue.map((patient) => (
                    <div key={patient.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {patient.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-medium">{patient.name}</h4>
                          <p className="text-sm text-gray-600">{patient.reason}</p>
                          <p className="text-sm text-gray-500">Assigned to {patient.doctor}</p>
                        </div>
                      </div>
                      
                      <div className="text-right space-y-2">
                        <p className="font-medium">{patient.time}</p>
                        <div className="flex items-center space-x-2">
                          <Badge 
                            variant={
                              patient.priority === 'high' ? 'destructive' :
                              patient.priority === 'medium' ? 'default' : 'secondary'
                            }
                            className="text-xs"
                          >
                            {patient.priority}
                          </Badge>
                          <Badge 
                            variant={
                              patient.vitals === 'completed' ? 'default' :
                              patient.vitals === 'in_progress' ? 'secondary' : 'outline'
                            }
                            className="text-xs"
                          >
                            {patient.vitals === 'completed' ? 'Vitals ✓' :
                             patient.vitals === 'in_progress' ? 'In Progress' : 'Vitals Pending'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex gap-2 mt-6">
                  <Button className="flex-1">
                    <Stethoscope className="h-4 w-4 mr-2" />
                    Take Vitals
                  </Button>
                  <Button variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    View Records
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Tasks */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5" />
                  <span>My Tasks</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tasks.map((task) => (
                    <div key={task.id} className={`flex items-center space-x-3 p-3 border rounded-lg ${task.completed ? 'bg-green-50 border-green-200' : 'bg-white'}`}>
                      <input 
                        type="checkbox" 
                        checked={task.completed}
                        className="rounded border-gray-300"
                      />
                      <div className="flex-1">
                        <p className={`text-sm ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                          {task.task}
                        </p>
                        <p className="text-xs text-gray-600">Patient: {task.patient}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">{task.dueTime}</p>
                        <Badge 
                          size="sm"
                          variant={
                            task.priority === 'high' ? 'destructive' :
                            task.priority === 'medium' ? 'default' : 'secondary'
                          }
                        >
                          {task.priority}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Alerts</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {alerts.map((alert) => (
                    <div key={alert.id} className="p-3 border border-red-200 bg-red-50 rounded-lg">
                      <div className="flex items-start space-x-2">
                        <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5" />
                        <div>
                          <p className="text-sm text-red-800">{alert.message}</p>
                          <p className="text-xs text-red-600 mt-1">{alert.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Alerts
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Thermometer className="h-4 w-4 mr-2" />
                  Record Vitals
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Heart className="h-4 w-4 mr-2" />
                  Medication Admin
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Patient Notes
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Update
                </Button>
              </CardContent>
            </Card>

            {/* Shift Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Shift Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>Shift Start:</span>
                    <span className="font-medium">7:00 AM</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Hours Worked:</span>
                    <span className="font-medium">2h 30m</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Patients Seen:</span>
                    <span className="font-medium">6</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Tasks Completed:</span>
                    <span className="font-medium">12</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}