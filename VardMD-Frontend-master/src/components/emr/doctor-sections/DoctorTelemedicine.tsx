import { useState } from "react";
import { Card, CardContent } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "../../ui/avatar";
import { Separator } from "../../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import {
  Video,
  Calendar,
  Clock,
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  FileText,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
  Play,
  History,
  PhoneCall
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { UnifiedChatInterface } from "../UnifiedChatInterface";
import { RecordingViewerModal } from "../modals/RecordingViewerModal";
import { ConsultationNotesModal } from "../modals/ConsultationNotesModal";
import { ScheduleTelemedicineModal } from "../modals/ScheduleTelemedicineModal";
import { getPatientImage } from "../../../utils/patientImages";

interface TeleconsultationAppointment {
  id: string;
  appointmentId: string;
  patientName: string;
  patientId: string;
  patientAge: number;
  patientGender: 'Male' | 'Female';
  scheduledDate: string;
  scheduledTime: string;
  duration: number; // minutes
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';
  consultationType: 'initial' | 'follow-up' | 'emergency';
  chiefComplaint: string;
  patientPhone: string;
  patientEmail: string;
  patientLocation: string;
  notes?: string;
  meetingLink?: string;
  recordingAvailable?: boolean;
}

const mockAppointments: TeleconsultationAppointment[] = [
  {
    id: 'TELE001',
    appointmentId: 'TC-2025-10-001',
    patientName: 'Chidinma Eze',
    patientId: 'PT-2024-0234',
    patientAge: 32,
    patientGender: 'Female',
    scheduledDate: '2025-10-16',
    scheduledTime: '15:00',
    duration: 30,
    status: 'scheduled',
    consultationType: 'follow-up',
    chiefComplaint: 'Follow-up for hypertension management',
    patientPhone: '+234 803 456 7890',
    patientEmail: 'chidinma.eze@email.com',
    patientLocation: 'Lekki, Lagos',
    notes: 'Patient requested to discuss recent blood pressure readings',
    meetingLink: 'https://meet.vardmd.ng/TC-2025-10-001'
  },
  {
    id: 'TELE002',
    appointmentId: 'TC-2025-10-002',
    patientName: 'Emeka Okonkwo',
    patientId: 'PT-2024-0567',
    patientAge: 45,
    patientGender: 'Male',
    scheduledDate: '2025-10-16',
    scheduledTime: '16:00',
    duration: 30,
    status: 'scheduled',
    consultationType: 'initial',
    chiefComplaint: 'Persistent lower back pain for 2 weeks',
    patientPhone: '+234 805 123 4567',
    patientEmail: 'emeka.okonkwo@email.com',
    patientLocation: 'Victoria Island, Lagos',
    meetingLink: 'https://meet.vardmd.ng/TC-2025-10-002'
  },
  {
    id: 'TELE003',
    appointmentId: 'TC-2025-10-003',
    patientName: 'Fatima Abubakar',
    patientId: 'PT-2024-0891',
    patientAge: 28,
    patientGender: 'Female',
    scheduledDate: '2025-10-16',
    scheduledTime: '14:30',
    duration: 30,
    status: 'completed',
    consultationType: 'initial',
    chiefComplaint: 'Skin rash and itching',
    patientPhone: '+234 807 987 6543',
    patientEmail: 'fatima.abubakar@email.com',
    patientLocation: 'Ikeja, Lagos',
    notes: 'Diagnosed with contact dermatitis. Prescribed topical corticosteroid.',
    recordingAvailable: true,
    meetingLink: 'https://meet.vardmd.ng/TC-2025-10-003'
  },
  {
    id: 'TELE004',
    appointmentId: 'TC-2025-10-004',
    patientName: 'Oluwaseun Adebayo',
    patientId: 'PT-2024-0123',
    patientAge: 52,
    patientGender: 'Male',
    scheduledDate: '2025-10-14',
    scheduledTime: '10:00',
    duration: 30,
    status: 'no-show',
    consultationType: 'follow-up',
    chiefComplaint: 'Diabetes management follow-up',
    patientPhone: '+234 809 234 5678',
    patientEmail: 'seun.adebayo@email.com',
    patientLocation: 'Surulere, Lagos'
  },
  {
    id: 'TELE005',
    appointmentId: 'TC-2025-10-005',
    patientName: 'Blessing Okafor',
    patientId: 'PT-2024-0345',
    patientAge: 38,
    patientGender: 'Female',
    scheduledDate: '2025-10-17',
    scheduledTime: '09:00',
    duration: 30,
    status: 'scheduled',
    consultationType: 'follow-up',
    chiefComplaint: 'Post-operative follow-up',
    patientPhone: '+234 806 789 0123',
    patientEmail: 'blessing.okafor@email.com',
    patientLocation: 'Ajah, Lagos',
    meetingLink: 'https://meet.vardmd.ng/TC-2025-10-005'
  }
];

interface DoctorTelemedicineProps {
  onNavigateToConsultation?: (patientId: string, patientName: string) => void;
  onNavigateToInternalChat?: () => void;
}

export function DoctorTelemedicine({ onNavigateToConsultation, onNavigateToInternalChat }: DoctorTelemedicineProps = {}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('scheduled');
  const [showChatInterface, setShowChatInterface] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedRecording, setSelectedRecording] = useState<TeleconsultationAppointment | null>(null);
  const [selectedNotes, setSelectedNotes] = useState<TeleconsultationAppointment | null>(null);

  const now = new Date();
  const todayStr = now.toISOString().split('T')[0];

  const scheduledAppointments = mockAppointments.filter(apt => 
    apt.status === 'scheduled' && apt.scheduledDate >= todayStr
  );

  const completedAppointments = mockAppointments.filter(apt => 
    apt.status === 'completed'
  );

  const upcomingToday = scheduledAppointments.filter(apt => 
    apt.scheduledDate === todayStr
  );

  const filterAppointments = (appointments: TeleconsultationAppointment[]) => {
    if (!searchQuery) return appointments;
    
    return appointments.filter(apt =>
      apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.appointmentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.chiefComplaint.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const getStatusBadge = (status: string) => {
    const configs = {
      scheduled: { 
        variant: 'default' as const, 
        className: 'bg-blue-500 hover:bg-blue-600',
        icon: Calendar
      },
      'in-progress': { 
        variant: 'default' as const, 
        className: 'bg-green-500 hover:bg-green-600 animate-pulse',
        icon: Video
      },
      completed: { 
        variant: 'default' as const, 
        className: 'bg-gray-500 hover:bg-gray-600',
        icon: CheckCircle
      },
      cancelled: { 
        variant: 'destructive' as const, 
        className: '',
        icon: XCircle
      },
      'no-show': { 
        variant: 'outline' as const, 
        className: 'border-orange-300 text-orange-600 dark:border-orange-700 dark:text-orange-400',
        icon: AlertCircle
      }
    };
    
    const config = configs[status as keyof typeof configs] || configs.scheduled;
    const Icon = config.icon;
    
    return (
      <Badge variant={config.variant} className={config.className}>
        <Icon className="h-3 w-3 mr-1" />
        {status.replace('-', ' ').toUpperCase()}
      </Badge>
    );
  };

  const getConsultationTypeBadge = (type: string) => {
    const configs = {
      initial: 'bg-purple-100 text-purple-700 dark:bg-purple-950/30 dark:text-purple-300 border-purple-200 dark:border-purple-800',
      'follow-up': 'bg-blue-100 text-blue-700 dark:bg-blue-950/30 dark:text-blue-300 border-blue-200 dark:border-blue-800',
      emergency: 'bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-300 border-red-200 dark:border-red-800'
    };
    
    return (
      <Badge variant="outline" className={configs[type as keyof typeof configs]}>
        {type.replace('-', ' ').toUpperCase()}
      </Badge>
    );
  };

  const handleJoinConsultation = (appointment: TeleconsultationAppointment) => {
    if (onNavigateToConsultation) {
      onNavigateToConsultation(appointment.patientId, appointment.patientName);
      toast.success(`Opening consultation workspace for ${appointment.patientName}`);
    } else {
      toast.success(`Joining video consultation with ${appointment.patientName}`);
      window.open(appointment.meetingLink, '_blank');
    }
  };

  const handleCall = (appointment: TeleconsultationAppointment) => {
    if (onNavigateToConsultation) {
      onNavigateToConsultation(appointment.patientId, appointment.patientName);
      toast.success(`Calling ${appointment.patientName} - Opening consultation workspace`);
    } else {
      toast.info('Calling patient...');
    }
  };

  const handleViewRecording = (appointment: TeleconsultationAppointment) => {
    setSelectedRecording(appointment);
  };

  const handleSendMessage = (appointment: TeleconsultationAppointment) => {
    if (onNavigateToInternalChat) {
      onNavigateToInternalChat();
      toast.success(`Opening chat with ${appointment.patientName}`);
    } else {
      setShowChatInterface(true);
    }
  };

  const handleCancelAppointment = (appointment: TeleconsultationAppointment) => {
    toast.success(`Appointment ${appointment.appointmentId} cancelled`);
  };

  const renderAppointmentCard = (appointment: TeleconsultationAppointment) => (
    <Card key={appointment.id} className="hover:shadow-lg transition-all duration-300 border-2">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 space-y-4">
            {/* Header */}
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div className="flex items-center gap-3">
                <Avatar className="h-14 w-14 border-2 border-primary/20">
                  <AvatarImage src={getPatientImage(appointment.patientName)} />
                  <AvatarFallback className="bg-gradient-to-br from-primary/20 to-primary/10">
                    {appointment.patientName.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold text-lg">{appointment.patientName}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-sm text-muted-foreground">{appointment.patientId}</p>
                    <span className="text-muted-foreground">•</span>
                    <Badge variant="outline" className="text-xs">{appointment.patientGender}</Badge>
                    <Badge variant="outline" className="text-xs">{appointment.patientAge}y</Badge>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                {getConsultationTypeBadge(appointment.consultationType)}
                {getStatusBadge(appointment.status)}
              </div>
            </div>

            {/* Chief Complaint */}
            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/30 dark:to-blue-900/20 rounded-lg border-2 border-blue-200 dark:border-blue-800">
              <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1 uppercase">Chief Complaint</p>
              <p className="font-medium text-blue-900 dark:text-blue-100">{appointment.chiefComplaint}</p>
            </div>

            {/* Schedule Info */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-muted/50 rounded-lg border">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="h-4 w-4 text-primary" />
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Date</p>
                </div>
                <p className="font-semibold">{new Date(appointment.scheduledDate).toLocaleDateString('en-NG', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short'
                })}</p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg border">
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="h-4 w-4 text-primary" />
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Time</p>
                </div>
                <p className="font-semibold">{appointment.scheduledTime}</p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg border">
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="h-4 w-4 text-primary" />
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Duration</p>
                </div>
                <p className="font-semibold">{appointment.duration} mins</p>
              </div>
              <div className="p-3 bg-muted/50 rounded-lg border">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="h-4 w-4 text-primary" />
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Location</p>
                </div>
                <p className="font-semibold text-sm">{appointment.patientLocation}</p>
              </div>
            </div>

            <Separator />

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <a href={`tel:${appointment.patientPhone}`} className="text-primary hover:underline font-medium">
                  {appointment.patientPhone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <a href={`mailto:${appointment.patientEmail}`} className="text-primary hover:underline font-medium">
                  {appointment.patientEmail}
                </a>
              </div>
            </div>

            {/* Notes */}
            {appointment.notes && (
              <div className="p-4 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/30 dark:to-amber-900/20 rounded-lg border-2 border-amber-200 dark:border-amber-800">
                <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 mb-1 uppercase">Notes</p>
                <p className="text-sm text-amber-900 dark:text-amber-100">{appointment.notes}</p>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex lg:flex-col gap-2 lg:min-w-[180px]">
            {appointment.status === 'scheduled' && (
              <>
                <Button 
                  className="flex-1 lg:flex-none bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-md"
                  onClick={() => handleJoinConsultation(appointment)}
                >
                  <Video className="h-4 w-4 mr-2" />
                  Join Call
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1 lg:flex-none border-2"
                  onClick={() => handleSendMessage(appointment)}
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Message
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1 lg:flex-none border-2 text-muted-foreground hover:text-foreground"
                  onClick={() => handleCall(appointment)}
                >
                  <PhoneCall className="h-4 w-4 mr-2" />
                  Call
                </Button>
                <Button 
                  variant="destructive" 
                  className="flex-1 lg:flex-none"
                  onClick={() => handleCancelAppointment(appointment)}
                >
                  <XCircle className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
              </>
            )}
            {appointment.status === 'completed' && (
              <>
                {appointment.recordingAvailable && (
                  <Button 
                    variant="outline" 
                    className="flex-1 lg:flex-none border-2"
                    onClick={() => handleViewRecording(appointment)}
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Recording
                  </Button>
                )}
                <Button 
                  variant="outline" 
                  className="flex-1 lg:flex-none border-2"
                  onClick={() => setSelectedNotes(appointment)}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  View Notes
                </Button>
              </>
            )}
            {appointment.status === 'no-show' && (
              <Button 
                variant="outline" 
                className="flex-1 lg:flex-none border-2"
                onClick={() => toast.info('Rescheduling appointment...')}
              >
                <Calendar className="h-4 w-4 mr-2" />
                Reschedule
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <Video className="h-6 w-6 text-primary" />
            Telemedicine Consultations
          </h2>
          <p className="text-muted-foreground mt-1">
            Manage your virtual patient consultations
          </p>
        </div>
        <Button onClick={() => setShowScheduleModal(true)} className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800">
          <Calendar className="h-4 w-4 mr-2" />
          Schedule New
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-blue-100/50 dark:from-blue-950/50 dark:to-blue-900/30">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Scheduled Today</p>
                <p className="text-3xl font-bold text-blue-700 dark:text-blue-300 mt-1">
                  {upcomingToday.length}
                </p>
              </div>
              <Calendar className="h-10 w-10 text-blue-500 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-emerald-200 dark:border-emerald-800 bg-gradient-to-br from-emerald-50 to-emerald-100/50 dark:from-emerald-950/50 dark:to-emerald-900/30">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">Total Scheduled</p>
                <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-300 mt-1">
                  {scheduledAppointments.length}
                </p>
              </div>
              <Video className="h-10 w-10 text-emerald-500 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 dark:border-purple-800 bg-gradient-to-br from-purple-50 to-purple-100/50 dark:from-purple-950/50 dark:to-purple-900/30">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">Completed</p>
                <p className="text-3xl font-bold text-purple-700 dark:text-purple-300 mt-1">
                  {completedAppointments.length}
                </p>
              </div>
              <CheckCircle className="h-10 w-10 text-purple-500 opacity-50" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-amber-200 dark:border-amber-800 bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/50 dark:to-amber-900/30">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-600 dark:text-amber-400 font-medium">No-Shows</p>
                <p className="text-3xl font-bold text-amber-700 dark:text-amber-300 mt-1">
                  {mockAppointments.filter(a => a.status === 'no-show').length}
                </p>
              </div>
              <AlertCircle className="h-10 w-10 text-amber-500 opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card className="border-2">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by patient name, appointment ID, or complaint..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-2"
            />
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-4">
        <TabsList className="grid w-full md:w-[450px] grid-cols-3 h-auto p-1">
          <TabsTrigger value="scheduled" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Calendar className="h-4 w-4" />
            <span className="hidden sm:inline">Scheduled</span>
            <Badge variant="secondary" className="ml-1">{scheduledAppointments.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="completed" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <CheckCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Completed</span>
            <Badge variant="secondary" className="ml-1">{completedAppointments.length}</Badge>
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <History className="h-4 w-4" />
            <span className="hidden sm:inline">History</span>
          </TabsTrigger>
        </TabsList>

        {/* Scheduled Tab */}
        <TabsContent value="scheduled" className="space-y-4">
          {upcomingToday.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg">Today's Appointments</h3>
                <Badge className="bg-blue-500">{upcomingToday.length}</Badge>
              </div>
              {filterAppointments(upcomingToday).map(renderAppointmentCard)}
            </div>
          )}

          {scheduledAppointments.filter(a => a.scheduledDate !== todayStr).length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg">Upcoming Appointments</h3>
                <Badge variant="outline">
                  {scheduledAppointments.filter(a => a.scheduledDate !== todayStr).length}
                </Badge>
              </div>
              {filterAppointments(scheduledAppointments.filter(a => a.scheduledDate !== todayStr)).map(renderAppointmentCard)}
            </div>
          )}

          {filterAppointments(scheduledAppointments).length === 0 && (
            <Card className="border-2">
              <CardContent className="py-16 text-center">
                <Video className="h-20 w-20 mx-auto mb-4 text-muted-foreground opacity-30" />
                <p className="text-lg font-medium text-muted-foreground">No scheduled telemedicine appointments</p>
                <p className="text-sm text-muted-foreground mt-2">Your upcoming virtual consultations will appear here</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Completed Tab */}
        <TabsContent value="completed" className="space-y-4">
          {filterAppointments(completedAppointments).length === 0 ? (
            <Card className="border-2">
              <CardContent className="py-16 text-center">
                <CheckCircle className="h-20 w-20 mx-auto mb-4 text-muted-foreground opacity-30" />
                <p className="text-lg font-medium text-muted-foreground">No completed consultations</p>
                <p className="text-sm text-muted-foreground mt-2">Completed video consultations will appear here</p>
              </CardContent>
            </Card>
          ) : (
            filterAppointments(completedAppointments).map(renderAppointmentCard)
          )}
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          {filterAppointments(mockAppointments).length === 0 ? (
            <Card className="border-2">
              <CardContent className="py-16 text-center">
                <History className="h-20 w-20 mx-auto mb-4 text-muted-foreground opacity-30" />
                <p className="text-lg font-medium text-muted-foreground">No consultation history</p>
                <p className="text-sm text-muted-foreground mt-2">Your telemedicine history will appear here</p>
              </CardContent>
            </Card>
          ) : (
            filterAppointments(mockAppointments).map(renderAppointmentCard)
          )}
        </TabsContent>
      </Tabs>

      {/* Recording Viewer Modal */}
      {selectedRecording && (
        <RecordingViewerModal
          appointmentId={selectedRecording.appointmentId}
          patientName={selectedRecording.patientName}
          recordingDate={selectedRecording.scheduledDate}
          onClose={() => setSelectedRecording(null)}
        />
      )}

      {/* Consultation Notes Modal */}
      {selectedNotes && (
        <ConsultationNotesModal
          appointmentId={selectedNotes.appointmentId}
          patientName={selectedNotes.patientName}
          consultationDate={selectedNotes.scheduledDate}
          notes={selectedNotes.notes || ''}
          onClose={() => setSelectedNotes(null)}
        />
      )}

      {/* Chat Interface Modal */}
      {showChatInterface && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-background rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="font-semibold text-lg">Patient Messages</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowChatInterface(false)}
              >
                <XCircle className="h-5 w-5" />
              </Button>
            </div>
            <div className="h-[calc(90vh-80px)]">
              <UnifiedChatInterface />
            </div>
          </div>
        </div>
      )}

      {/* Schedule Telemedicine Modal */}
      <ScheduleTelemedicineModal
        open={showScheduleModal}
        onClose={() => setShowScheduleModal(false)}
      />
    </div>
  );
}
