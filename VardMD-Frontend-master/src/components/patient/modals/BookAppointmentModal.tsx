import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Calendar } from "../../ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Card, CardContent } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User,
  FileText,
  CheckCircle2
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface BookAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  partnerName: string;
  partnerType: string;
  partnerAddress: string;
}

export function BookAppointmentModal({ 
  isOpen, 
  onClose, 
  partnerName, 
  partnerType,
  partnerAddress 
}: BookAppointmentModalProps) {
  const [step, setStep] = useState<'details' | 'datetime' | 'confirm'>('details');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const [appointmentType, setAppointmentType] = useState('');
  const [patientName, setPatientName] = useState('Adebayo Ogunleye');
  const [patientPhone, setPatientPhone] = useState('+234 803 456 7890');
  const [reason, setReason] = useState('');

  const timeSlots = [
    '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM',
    '04:00 PM', '05:00 PM'
  ];

  const appointmentTypes = [
    'General Consultation',
    'Follow-up',
    'Emergency',
    'Routine Check-up',
    'Specialist Consultation',
    'Laboratory Test',
    'Imaging/Scan',
    'Vaccination',
    'Other'
  ];

  const handleSubmit = () => {
    if (!selectedDate || !selectedTime || !appointmentType) {
      toast.error('Please fill in all required fields');
      return;
    }

    toast.success('Appointment booked successfully!');
    onClose();
    // Reset form
    setStep('details');
    setSelectedTime('');
    setAppointmentType('');
    setReason('');
  };

  const renderContent = () => {
    switch (step) {
      case 'details':
        return (
          <div className="space-y-4">
            <div>
              <Label>Patient Name *</Label>
              <Input
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Enter patient name"
              />
            </div>

            <div>
              <Label>Phone Number *</Label>
              <Input
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                placeholder="+234 XXX XXX XXXX"
              />
            </div>

            <div>
              <Label>Appointment Type *</Label>
              <Select value={appointmentType} onValueChange={setAppointmentType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select appointment type" />
                </SelectTrigger>
                <SelectContent>
                  {appointmentTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Reason for Visit</Label>
              <Textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Briefly describe the reason for your visit..."
                rows={3}
              />
            </div>

            <Button 
              className="w-full" 
              onClick={() => setStep('datetime')}
              disabled={!appointmentType}
            >
              Continue to Date & Time
            </Button>
          </div>
        );

      case 'datetime':
        return (
          <div className="space-y-4">
            <div>
              <Label className="mb-2 block">Select Date *</Label>
              <Card>
                <CardContent className="p-3">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date()}
                    className="rounded-md"
                  />
                </CardContent>
              </Card>
            </div>

            <div>
              <Label className="mb-2 block">Select Time *</Label>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTime(time)}
                    className="text-xs"
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="flex-1" 
                onClick={() => setStep('details')}
              >
                Back
              </Button>
              <Button 
                className="flex-1" 
                onClick={() => setStep('confirm')}
                disabled={!selectedDate || !selectedTime}
              >
                Continue to Confirm
              </Button>
            </div>
          </div>
        );

      case 'confirm':
        return (
          <div className="space-y-4">
            <Card className="border-2 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-blue-600" />
                  <div>
                    <p className="text-xs text-muted-foreground">Patient</p>
                    <p className="font-semibold">{patientName}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4 text-blue-600" />
                  <div>
                    <p className="text-xs text-muted-foreground">Date & Time</p>
                    <p className="font-semibold">
                      {selectedDate?.toLocaleDateString('en-NG', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </p>
                    <p className="text-sm">{selectedTime}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                  <div>
                    <p className="text-xs text-muted-foreground">Appointment Type</p>
                    <p className="font-semibold">{appointmentType}</p>
                  </div>
                </div>

                {reason && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Reason for Visit</p>
                    <p className="text-sm">{reason}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground mb-1">Provider</p>
                <p className="font-semibold">{partnerName}</p>
                <p className="text-sm text-muted-foreground">{partnerType}</p>
                <p className="text-xs text-muted-foreground mt-1">{partnerAddress}</p>
              </CardContent>
            </Card>

            <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
              <p className="text-xs text-amber-800 dark:text-amber-200">
                You will receive a confirmation message shortly. Please arrive 10 minutes before your appointment time.
              </p>
            </div>

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="flex-1" 
                onClick={() => setStep('datetime')}
              >
                Back
              </Button>
              <Button 
                className="flex-1 bg-green-600 hover:bg-green-700" 
                onClick={handleSubmit}
              >
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Confirm Booking
              </Button>
            </div>
          </div>
        );
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Book Appointment at {partnerName}</DialogTitle>
          <DialogDescription>
            Step {step === 'details' ? '1' : step === 'datetime' ? '2' : '3'} of 3
          </DialogDescription>
        </DialogHeader>

        {renderContent()}
      </DialogContent>
    </Dialog>
  );
}
