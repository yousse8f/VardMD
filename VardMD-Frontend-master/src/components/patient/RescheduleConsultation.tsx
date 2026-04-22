import { useState, useEffect } from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Label } from "../ui/label";
import { Calendar as CalendarIcon, Clock, ArrowLeft, Loader2 } from "lucide-react";
import { format } from "date-fns";
import type { UIConsultation } from "../../lib/api/consultations";
import { apiRequest } from "../../lib/api/client";
import { toast } from "sonner@2.0.3";

interface RescheduleConsultationProps {
  consultation: UIConsultation;
  onBack: () => void;
  onReschedule?: (consultationId: string, newDate: Date, newTime: string) => Promise<void>;
}

// Generate 30-min interval slots
const generateTimeSlots = (
  start: string,
  end: string,
  intervalMinutes = 30
): string[] => {
  const slots: string[] = [];
  const parseTime = (timeStr: string) => {
    const [hours, minutes] = timeStr.split(":").map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
  };
  const formatTime = (date: Date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")} ${ampm}`;
  };
  let current = parseTime(start);
  const endTime = parseTime(end);
  while (current < endTime) {
    slots.push(formatTime(current));
    current = new Date(current.getTime() + intervalMinutes * 60000);
  }
  return slots;
};

// Fetch provider availability
const fetchProviderAvailability = async (providerId: string) => {
  try {
    const result = await apiRequest<{ docs?: any[] }>(
      `/provider-availability/${providerId}`
    );
    return result?.docs || [];
  } catch (error) {
    console.error("Failed to fetch provider availability:", error);
    return [];
  }
};

export function RescheduleConsultation({
  consultation,
  onBack,
  onReschedule,
}: RescheduleConsultationProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [availabilityData, setAvailabilityData] = useState<any[]>([]);
  const [loadingTimeSlots, setLoadingTimeSlots] = useState(false);

  // Fetch provider availability on mount
  useEffect(() => {
    const loadAvailability = async () => {
      if (consultation.provider.id) {
        const availability = await fetchProviderAvailability(consultation.provider.id);
        setAvailabilityData(availability);
      }
    };
    loadAvailability();
  }, [consultation.provider.id]);

  // Update time slots when date is selected
  useEffect(() => {
    if (!selectedDate || availabilityData.length === 0) {
      setTimeSlots([]);
      setSelectedTime("");
      return;
    }

    setLoadingTimeSlots(true);

    const weekday = selectedDate.getDay(); // 0-6 (Sun-Sat)

    // Filter slots matching the selected weekday and status ON
    const matchedSlots = availabilityData.filter((slot) => {
      if (slot.weekday !== weekday) return false;
      if (slot.status !== "ON") return false;

      const sel = new Date(selectedDate);
      sel.setHours(0, 0, 0, 0);

      const from = slot.effectiveFrom ? new Date(slot.effectiveFrom) : null;
      const to = slot.effectiveTo ? new Date(slot.effectiveTo) : null;

      if (from) from.setHours(0, 0, 0, 0);
      if (to) to.setHours(0, 0, 0, 0);

      if (from && sel < from) return false;
      if (to && sel > to) return false;

      return true;
    });

    // Merge all time slots
    const allTimeSlots: string[] = [];
    matchedSlots.forEach((slot) => {
      if (slot.startTime && slot.endTime) {
        allTimeSlots.push(...generateTimeSlots(slot.startTime, slot.endTime));
      }
    });

    // Remove duplicates and sort
    const uniqueSlots = Array.from(new Set(allTimeSlots)).sort((a, b) => {
      const [ah, am, aamp] = a.match(/(\d+):(\d+) (AM|PM)/)!.slice(1) as any;
      const [bh, bm, bamp] = b.match(/(\d+):(\d+) (AM|PM)/)!.slice(1) as any;
      const aH =
        (aamp === "PM" ? (Number(ah) % 12) + 12 : Number(ah) % 12) * 60 +
        Number(am);
      const bH =
        (bamp === "PM" ? (Number(bh) % 12) + 12 : Number(bh) % 12) * 60 +
        Number(bm);
      return aH - bH;
    });

    setTimeSlots(uniqueSlots);
    setSelectedTime(""); // Reset selected time when date changes
    setLoadingTimeSlots(false);
  }, [selectedDate, availabilityData]);

  const handleSubmit = async () => {
    if (!selectedDate || !selectedTime) {
      return;
    }

    setIsSubmitting(true);
    try {
      // Combine date and time
      const [time, period] = selectedTime.split(" ");
      const [hours, minutes] = time.split(":").map(Number);
      let hour24 = hours;
      if (period === "PM" && hours !== 12) hour24 += 12;
      if (period === "AM" && hours === 12) hour24 = 0;

      const newDateTime = new Date(selectedDate);
      newDateTime.setHours(hour24, minutes, 0, 0);

      if (onReschedule) {
        await onReschedule(consultation.id, newDateTime, selectedTime);
        // Parent component handles success toast and navigation
        // After successful reschedule, go back to list
        onBack();
      } else {
        // TODO: Call API here when API path is provided
        // Example API call structure:
        // await apiRequest(`/consultations/${consultation.id}/reschedule`, {
        //   method: 'PATCH',
        //   body: JSON.stringify({ scheduledTime: newDateTime.toISOString() })
        // });
        console.log("Rescheduling consultation:", {
          consultationId: consultation.id,
          newDate: newDateTime,
          newTime: selectedTime,
        });
        toast.success("Consultation rescheduled successfully", {
          description: `New appointment: ${format(newDateTime, "EEEE, MMMM dd, yyyy 'at' h:mm a")}`,
        });
        // After successful reschedule, go back to list
        onBack();
      }
    } catch (error: any) {
      console.error("Failed to reschedule consultation:", error);
      const errorMessage = error?.response?.data?.message || error?.message || "Failed to reschedule consultation. Please try again.";
      toast.error("Reschedule Failed", {
        description: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const canSubmit = selectedDate !== undefined && selectedTime !== "";

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-semibold">Reschedule Consultation</h1>
          <p className="text-muted-foreground">
            Select a new date and time for your appointment
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Date Picker */}
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5" />
                  Select Date
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Choose a date for the rescheduled consultation
                </p>
              </div>

              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => {
                    if (date) {
                      const normalized = new Date(date);
                      normalized.setHours(0, 0, 0, 0);
                      setSelectedDate(normalized);
                    } else {
                      setSelectedDate(undefined);
                    }
                  }}
                  disabled={(date) => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    const selected = new Date(date);
                    selected.setHours(0, 0, 0, 0);
                    return selected < today;
                  }}
                  className="rounded-md border"
                />
              </div>

              {selectedDate && (
                <div className="mt-4 p-4 bg-primary/10 rounded-lg">
                  <p className="text-sm font-medium">
                    Selected Date: {format(selectedDate, "EEEE, MMMM dd, yyyy")}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Time Selector */}
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Select Time
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {selectedDate
                    ? "Choose a time slot for the consultation"
                    : "Please select a date first"}
                </p>
              </div>

              {selectedDate && (
                <div className="mb-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm">
                    <span className="font-medium">Selected Date:</span>{" "}
                    {format(selectedDate, "EEEE, MMMM dd, yyyy")}
                  </p>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="time-select">Available Time Slots</Label>
                {loadingTimeSlots ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-primary" />
                    <span className="ml-2 text-sm text-muted-foreground">
                      Loading available times...
                    </span>
                  </div>
                ) : (
                  <Select
                    value={selectedTime}
                    onValueChange={setSelectedTime}
                    disabled={!selectedDate || timeSlots.length === 0}
                  >
                    <SelectTrigger id="time-select" className="w-full">
                      <SelectValue
                        placeholder={
                          !selectedDate
                            ? "Select a date first"
                            : timeSlots.length === 0
                            ? "No available times"
                            : "Select a time slot"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent className="max-h-[300px]">
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </div>

              {selectedTime && (
                <div className="mt-4 p-4 bg-primary/10 rounded-lg">
                  <p className="text-sm font-medium">Selected Time: {selectedTime}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Current Schedule Info */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-2">
            <h3 className="font-semibold">Current Schedule</h3>
            <p className="text-sm text-muted-foreground">
              {format(new Date(consultation.scheduledTime), "EEEE, MMMM dd, yyyy 'at' h:mm a")}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Submit Button */}
      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={onBack}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} disabled={!canSubmit || isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Updating...
            </>
          ) : (
            "Confirm"
          )}
        </Button>
      </div>
    </div>
  );
}
