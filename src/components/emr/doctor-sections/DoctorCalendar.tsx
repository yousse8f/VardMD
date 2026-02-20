import { useState } from "react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Label } from "../../ui/label";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Video, 
  ChevronLeft, 
  ChevronRight, 
  Users, 
  ArrowLeft,
  MapPin,
  Phone
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface DoctorCalendarProps {
  onBack?: () => void;
  onStartConsultation?: (patientId: string, patientName: string) => void;
}

interface Appointment {
  id: string;
  patientName: string;
  time: string;
  type: string;
  mode: 'virtual' | 'in-person';
  reason: string;
  date: Date;
  color: string;
}

export function DoctorCalendar({ onBack, onStartConsultation }: DoctorCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [appointmentDetailOpen, setAppointmentDetailOpen] = useState(false);
  const [rescheduleModalOpen, setRescheduleModalOpen] = useState(false);
  const [rescheduleData, setRescheduleData] = useState({
    date: "",
    time: "",
    reason: ""
  });

  // Mock appointments with Nigerian data
  const appointments: Appointment[] = [
    {
      id: "1",
      patientName: "Adebayo Okonkwo",
      time: "09:00 AM",
      type: "Follow-up",
      mode: "virtual",
      reason: "Hypertension Check",
      date: new Date(2025, 9, 2),
      color: "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 border-pink-300 dark:border-pink-700"
    },
    {
      id: "2",
      patientName: "Chioma Nwosu",
      time: "10:30 AM",
      type: "Consultation",
      mode: "in-person",
      reason: "General Checkup",
      date: new Date(2025, 9, 5),
      color: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700"
    },
    {
      id: "3",
      patientName: "Ibrahim Yusuf",
      time: "02:00 PM",
      type: "Lab Review",
      mode: "virtual",
      reason: "Diabetes Management",
      date: new Date(2025, 9, 9),
      color: "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 border-pink-300 dark:border-pink-700"
    },
    {
      id: "4",
      patientName: "Ngozi Eze",
      time: "11:00 AM",
      type: "Consultation",
      mode: "in-person",
      reason: "Prenatal Care",
      date: new Date(2025, 9, 9),
      color: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700"
    },
    {
      id: "5",
      patientName: "Emeka Okoro",
      time: "10:00 AM",
      type: "Follow-up",
      mode: "virtual",
      reason: "Post-surgery Review",
      date: new Date(2025, 9, 14),
      color: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700"
    },
    {
      id: "6",
      patientName: "Fatima Hassan",
      time: "03:30 PM",
      type: "Consultation",
      mode: "in-person",
      reason: "Respiratory Issues",
      date: new Date(2025, 9, 14),
      color: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700"
    },
    {
      id: "7",
      patientName: "Oluwaseun Adeyemi",
      time: "09:30 AM",
      type: "New Patient",
      mode: "in-person",
      reason: "Initial Consultation",
      date: new Date(2025, 9, 19),
      color: "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 border-pink-300 dark:border-pink-700"
    },
    {
      id: "8",
      patientName: "Blessing Okafor",
      time: "02:00 PM",
      type: "Follow-up",
      mode: "virtual",
      reason: "Medication Review",
      date: new Date(2025, 9, 19),
      color: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-300 dark:border-orange-700"
    },
    {
      id: "9",
      patientName: "Chukwudi Mba",
      time: "11:00 AM",
      type: "Consultation",
      mode: "in-person",
      reason: "Back Pain Assessment",
      date: new Date(2025, 9, 22),
      color: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700"
    },
    {
      id: "10",
      patientName: "Aisha Bello",
      time: "04:00 PM",
      type: "Lab Review",
      mode: "virtual",
      reason: "Blood Test Results",
      date: new Date(2025, 9, 22),
      color: "bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 border-pink-300 dark:border-pink-700"
    },
    {
      id: "11",
      patientName: "Tunde Adebisi",
      time: "09:00 AM",
      type: "Follow-up",
      mode: "in-person",
      reason: "Cardiac Review",
      date: new Date(2025, 9, 28),
      color: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700"
    },
    {
      id: "12",
      patientName: "Hauwa Aliyu",
      time: "01:00 PM",
      type: "Consultation",
      mode: "virtual",
      reason: "Skin Condition",
      date: new Date(2025, 9, 28),
      color: "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border-orange-300 dark:border-orange-700"
    },
    {
      id: "13",
      patientName: "Segun Olawale",
      time: "03:00 PM",
      type: "New Patient",
      mode: "in-person",
      reason: "Annual Physical",
      date: new Date(2025, 9, 30),
      color: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-700"
    },
    {
      id: "14",
      patientName: "Kemi Ogunleye",
      time: "10:00 AM",
      type: "Follow-up",
      mode: "virtual",
      reason: "Allergy Management",
      date: new Date(2025, 9, 30),
      color: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-700"
    },
  ];

  // Get calendar days
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add previous month's days
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push({
        date: prevMonthLastDay - i,
        isCurrentMonth: false,
        fullDate: new Date(year, month - 1, prevMonthLastDay - i)
      });
    }

    // Add current month's days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        date: i,
        isCurrentMonth: true,
        fullDate: new Date(year, month, i)
      });
    }

    // Add next month's days to complete the grid
    const remainingDays = 42 - days.length; // 6 rows * 7 days
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        date: i,
        isCurrentMonth: false,
        fullDate: new Date(year, month + 1, i)
      });
    }

    return days;
  };

  const days = getDaysInMonth(currentDate);
  const monthYear = currentDate.toLocaleDateString('en-NG', { month: 'long', year: 'numeric' });

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const getAppointmentsForDate = (date: Date) => {
    return appointments.filter(apt => 
      apt.date.getDate() === date.getDate() &&
      apt.date.getMonth() === date.getMonth() &&
      apt.date.getFullYear() === date.getFullYear()
    );
  };

  const handleAppointmentClick = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setAppointmentDetailOpen(true);
  };

  const handleReschedule = () => {
    if (!selectedAppointment) return;
    setAppointmentDetailOpen(false);
    setRescheduleData({
      date: selectedAppointment.date.toISOString().split('T')[0],
      time: selectedAppointment.time,
      reason: ""
    });
    setRescheduleModalOpen(true);
  };

  const handleRescheduleSubmit = () => {
    if (!rescheduleData.date || !rescheduleData.time) {
      toast.error("Please select both date and time");
      return;
    }

    toast.success(`Appointment rescheduled successfully for ${selectedAppointment?.patientName}`);
    setRescheduleModalOpen(false);
    setSelectedAppointment(null);
    setRescheduleData({ date: "", time: "", reason: "" });
  };

  const handleStartConsultation = () => {
    if (!selectedAppointment) return;
    setAppointmentDetailOpen(false);
    if (onStartConsultation) {
      onStartConsultation(selectedAppointment.id, selectedAppointment.patientName);
    } else {
      toast.success(`Starting consultation for ${selectedAppointment.patientName}`);
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Header with Back Button */}
      <div className="flex items-center gap-4">
        {onBack && (
          <Button variant="outline" size="icon" onClick={onBack} className="shrink-0">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        )}
        <div className="flex-1">
          <h1 className="text-3xl font-semibold">My Calendar</h1>
          <p className="text-muted-foreground">View and manage your appointments</p>
        </div>
      </div>

      {/* Calendar Card */}
      <Card className="border-2">
        <CardContent className="p-6">
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              {/* Month/Year Dropdown */}
              <Select 
                value={`${currentDate.getMonth()}-${currentDate.getFullYear()}`}
                onValueChange={(value) => {
                  const [month, year] = value.split('-').map(Number);
                  setCurrentDate(new Date(year, month, 1));
                }}
              >
                <SelectTrigger className="w-[200px] border-2 font-semibold">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 24 }, (_, i) => {
                    const date = new Date();
                    date.setMonth(date.getMonth() - 12 + i);
                    return (
                      <SelectItem 
                        key={i} 
                        value={`${date.getMonth()}-${date.getFullYear()}`}
                      >
                        {date.toLocaleDateString('en-NG', { month: 'long', year: 'numeric' })}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>

              {/* Navigation Arrows */}
              <div className="flex items-center gap-1">
                <Button variant="outline" size="icon" onClick={goToPreviousMonth} className="h-9 w-9">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={goToNextMonth} className="h-9 w-9">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Today Button */}
            <Button variant="outline" onClick={goToToday} className="border-2">
              Today
            </Button>
          </div>

          {/* Calendar Grid */}
          <div className="space-y-2">
            {/* Week Days Header */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
              {days.map((day, index) => {
                const dayAppointments = getAppointmentsForDate(day.fullDate);
                const isToday = 
                  day.fullDate.getDate() === new Date().getDate() &&
                  day.fullDate.getMonth() === new Date().getMonth() &&
                  day.fullDate.getFullYear() === new Date().getFullYear();

                return (
                  <div
                    key={index}
                    className={`min-h-[120px] border-2 rounded-lg p-2 transition-all hover:shadow-md ${
                      day.isCurrentMonth 
                        ? 'bg-background border-border' 
                        : 'bg-muted/30 border-muted'
                    } ${isToday ? 'ring-2 ring-primary border-primary' : ''}`}
                  >
                    <div className={`text-sm font-semibold mb-2 ${
                      day.isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'
                    } ${isToday ? 'text-primary' : ''}`}>
                      {day.date}
                    </div>
                    
                    {/* Appointments */}
                    <div className="space-y-1">
                      {dayAppointments.slice(0, 3).map((appointment) => (
                        <button
                          key={appointment.id}
                          onClick={() => handleAppointmentClick(appointment)}
                          className={`w-full text-left px-2 py-1 rounded-md text-xs font-medium transition-all hover:scale-105 hover:shadow-sm border ${appointment.color}`}
                        >
                          {appointment.type}
                        </button>
                      ))}
                      {dayAppointments.length > 3 && (
                        <div className="text-xs text-muted-foreground text-center py-1">
                          +{dayAppointments.length - 3} more
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-6 pt-6 border-t flex flex-wrap items-center gap-4">
            <span className="text-sm font-medium text-muted-foreground">Legend:</span>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-pink-100 dark:bg-pink-900/30 border border-pink-300 dark:border-pink-700" />
              <span className="text-xs text-muted-foreground">Follow-up</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700" />
              <span className="text-xs text-muted-foreground">Consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-300 dark:border-emerald-700" />
              <span className="text-xs text-muted-foreground">Lab Review</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-purple-100 dark:bg-purple-900/30 border border-purple-300 dark:border-purple-700" />
              <span className="text-xs text-muted-foreground">New Patient</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appointment Detail Modal */}
      <Dialog open={appointmentDetailOpen} onOpenChange={setAppointmentDetailOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-primary" />
              Appointment Details
            </DialogTitle>
            <DialogDescription>
              View and manage this appointment
            </DialogDescription>
          </DialogHeader>

          {selectedAppointment && (
            <div className="space-y-4 py-4">
              {/* Patient Info */}
              <div className="p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border-2 border-primary/20">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-lg">{selectedAppointment.patientName}</h3>
                    <p className="text-sm text-muted-foreground">{selectedAppointment.reason}</p>
                  </div>
                  <Badge className={selectedAppointment.color}>
                    {selectedAppointment.type}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedAppointment.date.toLocaleDateString('en-NG')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedAppointment.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    {selectedAppointment.mode === 'virtual' ? (
                      <>
                        <Video className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        <span className="text-blue-600 dark:text-blue-400">Virtual</span>
                      </>
                    ) : (
                      <>
                        <MapPin className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-emerald-600 dark:text-emerald-400">In-Person</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>Dr. Consultation</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <Button 
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                  onClick={handleStartConsultation}
                >
                  <Video className="h-4 w-4 mr-2" />
                  Start Consultation
                </Button>
                <Button 
                  variant="outline"
                  className="w-full border-2"
                  onClick={handleReschedule}
                >
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  Reschedule
                </Button>
              </div>

              {/* Additional Info */}
              <div className="pt-4 border-t space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Patient Contact:</span>
                  <span className="font-medium">+234 803 XXX XXXX</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <div>
                    <span className="text-muted-foreground">Location:</span>
                    <p className="font-medium">VardMD Clinic, Victoria Island, Lagos</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setAppointmentDetailOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reschedule Modal */}
      <Dialog open={rescheduleModalOpen} onOpenChange={setRescheduleModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-primary" />
              Reschedule Appointment
            </DialogTitle>
            <DialogDescription>
              Reschedule appointment for {selectedAppointment?.patientName}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Current Appointment Info */}
            <div className="p-4 bg-muted rounded-lg space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium">Current:</span>
                <span>{selectedAppointment?.date.toLocaleDateString('en-NG')}</span>
                <span>at {selectedAppointment?.time}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{selectedAppointment?.reason}</span>
              </div>
            </div>

            {/* New Date */}
            <div className="space-y-2">
              <Label htmlFor="reschedule-date">New Date</Label>
              <Input
                id="reschedule-date"
                type="date"
                value={rescheduleData.date}
                onChange={(e) => setRescheduleData({ ...rescheduleData, date: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
                className="border-2"
              />
            </div>

            {/* New Time */}
            <div className="space-y-2">
              <Label htmlFor="reschedule-time">New Time</Label>
              <Select 
                value={rescheduleData.time} 
                onValueChange={(value) => setRescheduleData({ ...rescheduleData, time: value })}
              >
                <SelectTrigger id="reschedule-time" className="border-2">
                  <SelectValue placeholder="Select time slot" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="09:00 AM">09:00 AM</SelectItem>
                  <SelectItem value="09:30 AM">09:30 AM</SelectItem>
                  <SelectItem value="10:00 AM">10:00 AM</SelectItem>
                  <SelectItem value="10:30 AM">10:30 AM</SelectItem>
                  <SelectItem value="11:00 AM">11:00 AM</SelectItem>
                  <SelectItem value="11:30 AM">11:30 AM</SelectItem>
                  <SelectItem value="12:00 PM">12:00 PM</SelectItem>
                  <SelectItem value="02:00 PM">02:00 PM</SelectItem>
                  <SelectItem value="02:30 PM">02:30 PM</SelectItem>
                  <SelectItem value="03:00 PM">03:00 PM</SelectItem>
                  <SelectItem value="03:30 PM">03:30 PM</SelectItem>
                  <SelectItem value="04:00 PM">04:00 PM</SelectItem>
                  <SelectItem value="04:30 PM">04:30 PM</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Reason for Rescheduling */}
            <div className="space-y-2">
              <Label htmlFor="reschedule-reason">Reason for Rescheduling (Optional)</Label>
              <Textarea
                id="reschedule-reason"
                placeholder="Enter reason for rescheduling..."
                value={rescheduleData.reason}
                onChange={(e) => setRescheduleData({ ...rescheduleData, reason: e.target.value })}
                rows={3}
                className="border-2"
              />
            </div>

            {/* Notification Info */}
            <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-950/20 border-2 border-blue-200 dark:border-blue-800 rounded-lg">
              <Users className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5" />
              <p className="text-xs text-muted-foreground">
                The patient will be notified via SMS and email about the rescheduled appointment
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button 
              variant="outline" 
              onClick={() => {
                setRescheduleModalOpen(false);
                setSelectedAppointment(null);
                setRescheduleData({ date: "", time: "", reason: "" });
              }}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleRescheduleSubmit}
              className="bg-gradient-to-r from-primary to-primary/80"
            >
              Confirm Reschedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
