import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { RadioGroup, RadioGroupItem } from "../../ui/radio-group";
import { Calendar } from "../../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../ui/popover";
import { toast } from "sonner@2.0.3";
import { Video, Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";

interface ScheduleTelemedicineModalProps {
  open: boolean;
  onClose: () => void;
  patientId?: string;
}

export function ScheduleTelemedicineModal({ open, onClose, patientId = '' }: ScheduleTelemedicineModalProps) {
  const [date, setDate] = useState<Date>();
  const [formData, setFormData] = useState({
    patientId: patientId,
    patientName: '',
    patientPhone: '',
    patientEmail: '',
    consultationType: 'initial' as 'initial' | 'follow-up' | 'emergency',
    chiefComplaint: '',
    scheduledTime: '',
    duration: '30',
    notes: ''
  });

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!patientId && !formData.patientId) {
      toast.error('Please provide patient information');
      return;
    }

    if (!date) {
      toast.error('Please select a date');
      return;
    }

    if (!formData.scheduledTime) {
      toast.error('Please select a time slot');
      return;
    }

    if (!formData.chiefComplaint) {
      toast.error('Please provide chief complaint');
      return;
    }

    console.log('Scheduling telemedicine appointment:', { 
      ...formData, 
      scheduledDate: date,
      patientId: patientId || formData.patientId
    });
    
    toast.success('Telemedicine appointment scheduled successfully');
    onClose();
    
    // Reset form
    setDate(undefined);
    setFormData({
      patientId: patientId,
      patientName: '',
      patientPhone: '',
      patientEmail: '',
      consultationType: 'initial',
      chiefComplaint: '',
      scheduledTime: '',
      duration: '30',
      notes: ''
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-green-100 dark:bg-green-950/30 rounded-lg">
              <Video className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <DialogTitle>Schedule Telemedicine Appointment</DialogTitle>
              <DialogDescription>Set up a virtual consultation with a patient</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Patient Information */}
          {!patientId && (
            <div className="p-4 border border-border rounded-lg space-y-4 bg-muted/30">
              <h4 className="font-medium">Patient Information</h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="patientId">Patient ID *</Label>
                  <Input
                    id="patientId"
                    value={formData.patientId}
                    onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                    placeholder="e.g., PT-2024-0234"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="patientName">Patient Name *</Label>
                  <Input
                    id="patientName"
                    value={formData.patientName}
                    onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                    placeholder="Enter patient name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="patientPhone">Patient Phone *</Label>
                  <Input
                    id="patientPhone"
                    value={formData.patientPhone}
                    onChange={(e) => setFormData({ ...formData, patientPhone: e.target.value })}
                    placeholder="+234 xxx xxx xxxx"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="patientEmail">Patient Email *</Label>
                  <Input
                    id="patientEmail"
                    type="email"
                    value={formData.patientEmail}
                    onChange={(e) => setFormData({ ...formData, patientEmail: e.target.value })}
                    placeholder="patient@email.com"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* Consultation Type */}
          <div>
            <Label>Consultation Type *</Label>
            <RadioGroup 
              value={formData.consultationType} 
              onValueChange={(value: any) => setFormData({ ...formData, consultationType: value })}
              className="flex space-x-4 mt-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="initial" id="initial" />
                <Label htmlFor="initial" className="cursor-pointer font-normal">Initial Consultation</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="follow-up" id="follow-up" />
                <Label htmlFor="follow-up" className="cursor-pointer font-normal">Follow-up</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="emergency" id="emergency" />
                <Label htmlFor="emergency" className="cursor-pointer font-normal">Emergency</Label>
              </div>
            </RadioGroup>
          </div>

          {/* Chief Complaint */}
          <div>
            <Label htmlFor="chiefComplaint">Chief Complaint *</Label>
            <Textarea
              id="chiefComplaint"
              value={formData.chiefComplaint}
              onChange={(e) => setFormData({ ...formData, chiefComplaint: e.target.value })}
              placeholder="Brief description of patient's main concern..."
              rows={3}
              required
            />
          </div>

          {/* Date and Time Selection */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Appointment Date *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) =>
                      date < new Date(new Date().setHours(0, 0, 0, 0))
                    }
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div>
              <Label htmlFor="scheduledTime">Time Slot *</Label>
              <Select 
                value={formData.scheduledTime} 
                onValueChange={(value) => setFormData({ ...formData, scheduledTime: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select time" />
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
          </div>

          {/* Duration */}
          <div>
            <Label htmlFor="duration">Consultation Duration *</Label>
            <Select 
              value={formData.duration} 
              onValueChange={(value) => setFormData({ ...formData, duration: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="15">15 minutes</SelectItem>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="45">45 minutes</SelectItem>
                <SelectItem value="60">60 minutes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Additional Notes */}
          <div>
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any special requirements or notes for the consultation..."
              rows={2}
            />
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
            <p className="text-sm text-blue-900 dark:text-blue-200">
              <strong>Note:</strong> Meeting link will be automatically generated and sent to the patient 
              via SMS and email 24 hours before the scheduled appointment.
            </p>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Schedule Appointment</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
