import { useState, useEffect } from "react";
import { Card, CardContent } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Calendar } from "../../ui/calendar";
import { BookingData } from "../BookingFlow";
import { apiRequest } from "../../../lib/api/client";
import { ChevronRight, Clock, Calendar as CalendarIcon } from "lucide-react";

interface SchedulingStepProps {
  bookingData: BookingData;
  updateBookingData: (updates: Partial<BookingData>) => void;
  onNext: () => void;
}

export function SchedulingStep({
  bookingData,
  updateBookingData,
  onNext,
}: SchedulingStepProps) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [availabilityData, setAvailabilityData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const today = new Date();
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 3);

  // Get provider ID from booking data
  const getProviderId = (): string | null => {
    // Check for different provider types
    if (bookingData.selectedProvider?.id) {
      return bookingData.selectedProvider.id;
    }
    if (bookingData.selectedNurse?.id) {
      return bookingData.selectedNurse.id;
    }
    if (bookingData.selectedPharmacist?.id) {
      return bookingData.selectedPharmacist.id;
    }
    if (bookingData.selectedTherapist?.id) {
      return bookingData.selectedTherapist.id;
    }
    if (bookingData.selectedCaregiver?.id) {
      return bookingData.selectedCaregiver.id;
    }
    return null;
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

  // Load availability when provider is selected
  useEffect(() => {
    const providerId = getProviderId();
    if (!providerId) {
      setAvailabilityData([]);
      setLoading(false);
      return;
    }

    const loadAvailability = async () => {
      setLoading(true);
      const availability = await fetchProviderAvailability(providerId);
      setAvailabilityData(availability);
      setLoading(false);
    };
    loadAvailability();
  }, [
    bookingData.selectedProvider?.id,
    bookingData.selectedNurse?.id,
    bookingData.selectedPharmacist?.id,
    bookingData.selectedTherapist?.id,
    bookingData.selectedCaregiver?.id,
  ]);

  // Update time slots whenever selectedDate changes
  useEffect(() => {
    if (!selectedDate || availabilityData.length === 0) {
      setTimeSlots([]);
      setSelectedTime(null);
      updateBookingData({ selectedTime: null });
      return;
    }

    const weekday = selectedDate.getDay(); // 0–6 exactly like JS + your API


    // Filter all docs matching the selected weekday and status ON, including effective dates
  const matchedSlots = availabilityData.filter((slot) => {
  if (slot.weekday !== weekday) return false;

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
      allTimeSlots.push(...generateTimeSlots(slot.startTime, slot.endTime));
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
    setSelectedTime(null);
    updateBookingData({ selectedTime: null });
  }, [selectedDate, availabilityData]);

 const handleDateSelect = (date: Date | undefined) => {
  if (!date) return;

  const normalized = new Date(date);
  normalized.setHours(0, 0, 0, 0);

  setSelectedDate(normalized);

  updateBookingData({
    selectedDate: normalized.toISOString(),
    selectedTime: null
  });
};


  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    updateBookingData({ selectedTime: time });
  };

  const canProceed = selectedDate && selectedTime;
  const providerId = getProviderId();

  // Show message if no provider is selected
  if (!providerId) {
    return (
      <div className="space-y-6">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold mb-2">
            When would you like to meet?
          </h2>
          <p className="text-gray-600">
            Select a date and time that works for you
          </p>
        </div>
        <Card>
          <CardContent className="p-8 text-center">
            <Clock className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">
              No provider selected. Please go back and select a provider first.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold mb-2">
          When would you like to meet?
        </h2>
        <p className="text-gray-600">
          Select a date and time that works for you
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calendar */}
        <div>
          <h3 className="font-semibold mb-4 flex items-center space-x-2">
            <CalendarIcon className="h-5 w-5" />
            <span>Select Date</span>
          </h3>
          <Card>
            <CardContent className="p-4">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={handleDateSelect}
                disabled={(date) => {
                  const d = new Date(date);
                  d.setHours(0, 0, 0, 0);

                  const t = new Date();
                  t.setHours(0, 0, 0, 0);

                  const max = new Date(maxDate);
                  max.setHours(0, 0, 0, 0);

                  return d < t || d > max;
                }}
              />
            </CardContent>
          </Card>
        </div>

        {/* Time Slots */}
        <div>
          <h3 className="font-semibold mb-4 flex items-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>Available Times</span>
          </h3>

          {loading ? (
            <p>Loading available times...</p>
          ) : selectedDate ? (
            timeSlots.length > 0 ? (
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleTimeSelect(time)}
                    className="text-sm"
                  >
                    {time}
                  </Button>
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Clock className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">
                    No available times for this date
                  </p>
                </CardContent>
              </Card>
            )
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Clock className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  Please select a date first to see available times
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Selected Summary */}
      {selectedDate && selectedTime && (
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <h4 className="font-medium">Selected Appointment</h4>
              <p className="text-sm text-gray-600">
                {selectedDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}{" "}
                at {selectedTime}
              </p>
            </div>
            <Badge className="bg-primary text-white">Confirmed</Badge>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end pt-6 border-t">
        <Button
          onClick={onNext}
          disabled={!canProceed}
          className="flex items-center space-x-2"
        >
          <span>Continue</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
