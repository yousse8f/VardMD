import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Switch } from "../ui/switch";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Phone, 
  Video, 
  MapPin, 
  Bell, 
  Mail, 
  MessageSquare,
  Plus,
  Edit,
  Trash2,
  CheckCircle
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner@2.0.3";

interface FollowupAppointment {
  id: string;
  patient: string;
  patientId: string;
  followupDate: Date;
  followupTime: string;
  type: "general" | "lab_review" | "symptom_check" | "medication_review";
  mode: "video" | "phone" | "in_person";
  reason: string;
  responsibleProvider: string;
  status: "scheduled" | "confirmed" | "rescheduled" | "cancelled";
  reminderPreferences: {
    sms: boolean;
    email: boolean;
    call: boolean;
  };
  notes: string;
  createdDate: string;
}

export function FollowupScheduling() {
  const [followupAppointments, setFollowupAppointments] = useState<FollowupAppointment[]>([
    {
      id: "fu_1",
      patient: "Adebayo Ogundimu",
      patientId: "PAT001",
      followupDate: new Date(2025, 0, 18), // January 18, 2025
      followupTime: "10:00 AM",
      type: "lab_review",
      mode: "video",
      reason: "Review lipid panel results and adjust medication if needed",
      responsibleProvider: "Dr. Amaka Okafor",
      status: "scheduled",
      reminderPreferences: {
        sms: true,
        email: true,
        call: false
      },
      notes: "Patient prefers morning appointments",
      createdDate: "January 4, 2025"
    },
    {
      id: "fu_2",
      patient: "Kemi Adebisi",
      patientId: "PAT002", 
      followupDate: new Date(2025, 0, 20), // January 20, 2025
      followupTime: "2:30 PM",
      type: "symptom_check",
      mode: "phone",
      reason: "Check on chest pain symptoms and medication response",
      responsibleProvider: "Dr. Amaka Okafor",
      status: "confirmed",
      reminderPreferences: {
        sms: true,
        email: false,
        call: true
      },
      notes: "Patient requested phone consultation due to work schedule",
      createdDate: "January 4, 2025"
    }
  ]);

  const [isSchedulingNew, setIsSchedulingNew] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [newFollowup, setNewFollowup] = useState({
    patient: "",
    patientId: "",
    followupTime: "",
    type: "general" as const,
    mode: "video" as const,
    reason: "",
    responsibleProvider: "Dr. Amaka Okafor",
    reminderPreferences: {
      sms: true,
      email: true,
      call: false
    },
    notes: ""
  });

  const availablePatients = [
    { id: "PAT001", name: "Adebayo Ogundimu" },
    { id: "PAT002", name: "Kemi Adebisi" },
    { id: "PAT003", name: "Emeka Nwosu" },
    { id: "PAT004", name: "Fatima Ibrahim" },
    { id: "PAT005", name: "Chioma Okeke" }
  ];

  const availableProviders = [
    "Dr. Amaka Okafor",
    "Dr. Chidi Okonkwo", 
    "Dr. Folake Adeyemi",
    "Dr. Ibrahim Musa"
  ];

  const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM"
  ];

  const followupTypes = [
    { value: "general", label: "General Follow-up" },
    { value: "lab_review", label: "Lab Results Review" },
    { value: "symptom_check", label: "Symptom Check" },
    { value: "medication_review", label: "Medication Review" }
  ];

  const handleScheduleFollowup = () => {
    if (!selectedDate || !newFollowup.patient || !newFollowup.followupTime || !newFollowup.reason) {
      toast.error("Please fill in all required fields");
      return;
    }

    const selectedPatient = availablePatients.find(p => p.id === newFollowup.patient);
    if (!selectedPatient) {
      toast.error("Please select a valid patient");
      return;
    }

    const appointment: FollowupAppointment = {
      id: `fu_${Date.now()}`,
      patient: selectedPatient.name,
      patientId: newFollowup.patient,
      followupDate: selectedDate,
      followupTime: newFollowup.followupTime,
      type: newFollowup.type,
      mode: newFollowup.mode,
      reason: newFollowup.reason,
      responsibleProvider: newFollowup.responsibleProvider,
      status: "scheduled",
      reminderPreferences: newFollowup.reminderPreferences,
      notes: newFollowup.notes,
      createdDate: new Date().toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })
    };

    setFollowupAppointments([...followupAppointments, appointment]);
    
    // Reset form
    setNewFollowup({
      patient: "",
      patientId: "",
      followupTime: "",
      type: "general",
      mode: "video",
      reason: "",
      responsibleProvider: "Dr. Amaka Okafor",
      reminderPreferences: {
        sms: true,
        email: true,
        call: false
      },
      notes: ""
    });
    setSelectedDate(undefined);
    setIsSchedulingNew(false);
    
    toast.success("Follow-up appointment scheduled successfully");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "scheduled":
        return <Badge variant="secondary">Scheduled</Badge>;
      case "confirmed":
        return <Badge className="bg-green-100 text-green-800">Confirmed</Badge>;
      case "rescheduled":
        return <Badge className="bg-yellow-100 text-yellow-800">Rescheduled</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getTypeBadge = (type: string) => {
    const typeLabels = {
      general: "General",
      lab_review: "Lab Review",
      symptom_check: "Symptom Check", 
      medication_review: "Med Review"
    };
    return <Badge variant="outline">{typeLabels[type as keyof typeof typeLabels]}</Badge>;
  };

  const getModeBadge = (mode: string) => {
    switch (mode) {
      case "video":
        return <Badge className="bg-blue-100 text-blue-800 flex items-center gap-1"><Video className="w-3 h-3" />Video</Badge>;
      case "phone":
        return <Badge className="bg-green-100 text-green-800 flex items-center gap-1"><Phone className="w-3 h-3" />Phone</Badge>;
      case "in_person":
        return <Badge className="bg-gray-100 text-gray-800 flex items-center gap-1"><MapPin className="w-3 h-3" />In-Person</Badge>;
      default:
        return <Badge variant="outline">{mode}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="w-5 h-5" />
              Follow-up Scheduling
            </CardTitle>
            <Button onClick={() => setIsSchedulingNew(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Schedule Follow-up
            </Button>
          </div>
        </CardHeader>
        
        <CardContent>
          {/* New Follow-up Form */}
          {isSchedulingNew && (
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg">Schedule New Follow-up Appointment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Patient Selection */}
                  <div className="space-y-2">
                    <Label>Patient *</Label>
                    <Select value={newFollowup.patient} onValueChange={(value) => setNewFollowup({...newFollowup, patient: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select patient..." />
                      </SelectTrigger>
                      <SelectContent>
                        {availablePatients.map((patient) => (
                          <SelectItem key={patient.id} value={patient.id}>
                            {patient.name} ({patient.id})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Date Selection */}
                  <div className="space-y-2">
                    <Label>Follow-up Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start text-left">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, "PPP") : "Select date..."}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Time Selection */}
                  <div className="space-y-2">
                    <Label>Time *</Label>
                    <Select value={newFollowup.followupTime} onValueChange={(value) => setNewFollowup({...newFollowup, followupTime: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select time..." />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Provider Assignment */}
                  <div className="space-y-2">
                    <Label>Responsible Provider</Label>
                    <Select value={newFollowup.responsibleProvider} onValueChange={(value) => setNewFollowup({...newFollowup, responsibleProvider: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {availableProviders.map((provider) => (
                          <SelectItem key={provider} value={provider}>
                            {provider}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Follow-up Type */}
                <div className="space-y-3">
                  <Label>Follow-up Type</Label>
                  <RadioGroup value={newFollowup.type} onValueChange={(value: any) => setNewFollowup({...newFollowup, type: value})}>
                    <div className="grid grid-cols-2 gap-4">
                      {followupTypes.map((type) => (
                        <div key={type.value} className="flex items-center space-x-2">
                          <RadioGroupItem value={type.value} id={type.value} />
                          <Label htmlFor={type.value}>{type.label}</Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>

                {/* Consultation Mode */}
                <div className="space-y-3">
                  <Label>Consultation Mode</Label>
                  <RadioGroup value={newFollowup.mode} onValueChange={(value: any) => setNewFollowup({...newFollowup, mode: value})}>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="video" id="video" />
                        <Label htmlFor="video" className="flex items-center gap-2">
                          <Video className="w-4 h-4" />
                          Video Call
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="phone" id="phone" />
                        <Label htmlFor="phone" className="flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          Phone Call
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="in_person" id="in_person" />
                        <Label htmlFor="in_person" className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          In-Person
                        </Label>
                      </div>
                    </div>
                  </RadioGroup>
                </div>

                {/* Reason */}
                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Follow-up *</Label>
                  <Textarea
                    id="reason"
                    placeholder="Describe the purpose of this follow-up appointment..."
                    value={newFollowup.reason}
                    onChange={(e) => setNewFollowup({...newFollowup, reason: e.target.value})}
                    rows={3}
                  />
                </div>

                {/* Reminder Preferences */}
                <div className="space-y-3">
                  <Label>Reminder Preferences</Label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-green-600" />
                        <Label>SMS Reminders</Label>
                      </div>
                      <Switch
                        checked={newFollowup.reminderPreferences.sms}
                        onCheckedChange={(checked) => setNewFollowup({
                          ...newFollowup,
                          reminderPreferences: {...newFollowup.reminderPreferences, sms: checked}
                        })}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-blue-600" />
                        <Label>Email Reminders</Label>
                      </div>
                      <Switch
                        checked={newFollowup.reminderPreferences.email}
                        onCheckedChange={(checked) => setNewFollowup({
                          ...newFollowup,
                          reminderPreferences: {...newFollowup.reminderPreferences, email: checked}
                        })}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-purple-600" />
                        <Label>Phone Call Reminders</Label>
                      </div>
                      <Switch
                        checked={newFollowup.reminderPreferences.call}
                        onCheckedChange={(checked) => setNewFollowup({
                          ...newFollowup,
                          reminderPreferences: {...newFollowup.reminderPreferences, call: checked}
                        })}
                      />
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any special instructions or notes..."
                    value={newFollowup.notes}
                    onChange={(e) => setNewFollowup({...newFollowup, notes: e.target.value})}
                    rows={2}
                  />
                </div>

                <div className="flex gap-3">
                  <Button onClick={handleScheduleFollowup} className="flex-1">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Schedule Follow-up
                  </Button>
                  <Button variant="outline" onClick={() => setIsSchedulingNew(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Follow-up Appointments List */}
          <div className="space-y-4">
            <h3 className="font-medium">Scheduled Follow-up Appointments</h3>
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Mode</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {followupAppointments.map((appointment) => (
                    <TableRow key={appointment.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{appointment.patient}</p>
                          <p className="text-sm text-gray-500">{appointment.patientId}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <CalendarIcon className="w-4 h-4 text-gray-400" />
                          <div>
                            <p className="text-sm">{format(appointment.followupDate, "MMM dd, yyyy")}</p>
                            <p className="text-xs text-gray-500">{appointment.followupTime}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        {getTypeBadge(appointment.type)}
                      </TableCell>
                      <TableCell>
                        {getModeBadge(appointment.mode)}
                      </TableCell>
                      <TableCell>
                        <p className="text-sm line-clamp-2">{appointment.reason}</p>
                      </TableCell>
                      <TableCell>
                        {getStatusBadge(appointment.status)}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline">
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {followupAppointments.length === 0 && (
              <div className="text-center py-8">
                <CalendarIcon className="w-12 h-12 mx-auto text-gray-400 mb-3" />
                <p className="text-gray-500">No follow-up appointments scheduled</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}