import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { 
  Calendar, 
  Clock, 
  Video, 
  FileText, 
  MessageSquare, 
  Users,
  Activity,
  TrendingUp,
  Phone,
  CheckCircle
} from "lucide-react";

export function DoctorDashboard() {
  const todayAppointments = [
    {
      id: 1,
      patient: "Adebayo Ogundimu",
      time: "9:00 AM",
      type: "General Consultation", 
      mode: "Video Call",
      status: "confirmed",
      duration: "30 min"
    },
    {
      id: 2,
      patient: "Fatima Abdullahi", 
      time: "10:30 AM",
      type: "Follow-up",
      mode: "Audio Call",
      status: "confirmed",
      duration: "15 min"
    },
    {
      id: 3,
      patient: "Chukwuemeka Eze",
      time: "2:00 PM", 
      type: "Specialist Consultation",
      mode: "Video Call",
      status: "pending",
      duration: "45 min"
    },
    {
      id: 4,
      patient: "Aisha Mohammed",
      time: "3:30 PM",
      type: "General Consultation",
      mode: "In-Person",
      status: "confirmed", 
      duration: "30 min"
    }
  ];

  const stats = [
    {
      title: "Today's Patients",
      value: "12",
      change: "+2 from yesterday",
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: "Completed Consultations", 
      value: "8",
      change: "67% completion rate",
      icon: CheckCircle,
      color: "text-green-600"
    },
    {
      title: "Average Rating",
      value: "4.8",
      change: "+0.2 this month",
      icon: TrendingUp,
      color: "text-purple-600"
    },
    {
      title: "Total Revenue",
      value: "₦245,000",
      change: "+15% this week",
      icon: Activity,
      color: "text-orange-600"
    }
  ];

  const recentPatients = [
    {
      id: 1,
      name: "Ngozi Okwu",
      lastVisit: "Yesterday",
      condition: "Hypertension Follow-up",
      status: "stable"
    },
    {
      id: 2,
      name: "Yusuf Garba",
      lastVisit: "2 days ago", 
      condition: "Annual Physical",
      status: "completed"
    },
    {
      id: 3,
      name: "Funmi Adeyemi",
      lastVisit: "3 days ago",
      condition: "Skin Rash Consultation", 
      status: "needs_followup"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Good morning, Dr. Adesanya</h1>
          <p className="text-gray-600">You have 4 appointments scheduled for today</p>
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
          {/* Today's Schedule */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>Today's Schedule</span>
                  </CardTitle>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {todayAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="bg-primary/10 rounded-full p-2">
                          <Clock className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">{appointment.patient}</h4>
                          <p className="text-sm text-gray-600">{appointment.type}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            {appointment.mode === 'Video Call' ? (
                              <Video className="h-4 w-4 text-blue-600" />
                            ) : appointment.mode === 'Audio Call' ? (
                              <Phone className="h-4 w-4 text-green-600" />
                            ) : (
                              <Users className="h-4 w-4 text-purple-600" />
                            )}
                            <span className="text-sm text-gray-600">{appointment.mode}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{appointment.time}</p>
                        <p className="text-sm text-gray-600">{appointment.duration}</p>
                        <Badge 
                          variant={appointment.status === 'confirmed' ? 'default' : 'secondary'}
                          className="mt-1"
                        >
                          {appointment.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex gap-2 mt-6">
                  <Button className="flex-1">
                    <Video className="h-4 w-4 mr-2" />
                    Start Next Call
                  </Button>
                  <Button variant="outline">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Messages
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Write Prescription
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Activity className="h-4 w-4 mr-2" />
                  View Lab Results
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Update Schedule
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Patient Messages
                </Button>
              </CardContent>
            </Card>

            {/* Recent Patients */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Recent Patients</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentPatients.map((patient) => (
                    <div key={patient.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {patient.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{patient.name}</h4>
                        <p className="text-xs text-gray-600">{patient.condition}</p>
                        <p className="text-xs text-gray-500">{patient.lastVisit}</p>
                      </div>
                      <Badge 
                        size="sm"
                        variant={
                          patient.status === 'stable' ? 'default' :
                          patient.status === 'completed' ? 'secondary' : 'destructive'
                        }
                      >
                        {patient.status.replace('_', ' ')}
                      </Badge>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Patients
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}