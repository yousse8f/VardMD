import { useState } from "react";
import { Card } from "../../ui/card";
import { Button } from "../../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";

interface CalendarEvent {
  id: string;
  date: Date;
  title: string;
  type: 'consultation' | 'follow-up' | 'lab-review' | 'new-patient';
}

const eventColors = {
  'consultation': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200',
  'follow-up': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 border-yellow-200',
  'lab-review': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300 border-pink-200',
  'new-patient': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300 border-pink-200',
};

const mockEvents: CalendarEvent[] = [
  { id: '1', date: new Date(2025, 9, 2), title: 'Task', type: 'follow-up' },
  { id: '2', date: new Date(2025, 9, 5), title: 'Consultation', type: 'consultation' },
  { id: '3', date: new Date(2025, 9, 9), title: 'Lab Review', type: 'lab-review' },
  { id: '4', date: new Date(2025, 9, 9), title: 'Consultation', type: 'consultation' },
  { id: '5', date: new Date(2025, 9, 14), title: 'Task', type: 'follow-up' },
  { id: '6', date: new Date(2025, 9, 14), title: 'Consultation', type: 'consultation' },
  { id: '7', date: new Date(2025, 9, 19), title: 'New Patient', type: 'new-patient' },
  { id: '8', date: new Date(2025, 9, 19), title: 'Task', type: 'follow-up' },
  { id: '9', date: new Date(2025, 9, 22), title: 'Consultation', type: 'consultation' },
  { id: '10', date: new Date(2025, 9, 22), title: 'Lab Review', type: 'lab-review' },
  { id: '11', date: new Date(2025, 9, 28), title: 'Task', type: 'follow-up' },
  { id: '12', date: new Date(2025, 9, 28), title: 'Consultation', type: 'consultation' },
  { id: '13', date: new Date(2025, 9, 30), title: 'New Patient', type: 'new-patient' },
  { id: '14', date: new Date(2025, 9, 30), title: 'Task', type: 'follow-up' },
];

interface NurseCalendarProps {
  onBack: () => void;
  onNavigateToTasks: () => void;
  onNavigateToConsultation?: () => void;
  onNavigateToOrders?: () => void;
  onNavigateToEmergency?: () => void;
}

export function NurseCalendar({ onBack, onNavigateToTasks, onNavigateToConsultation, onNavigateToOrders, onNavigateToEmergency }: NurseCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 9, 17)); // October 17, 2025
  const [selectedMonth, setSelectedMonth] = useState("October 2025");

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getMonthYear = (date: Date) => {
    return `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];

    // Add empty cells for days before the month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      const prevMonthDay = new Date(year, month, -startingDayOfWeek + i + 1);
      days.push(prevMonthDay);
    }

    // Add all days in the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    // Add days from next month to complete the last week
    const remainingDays = 7 - (days.length % 7);
    if (remainingDays < 7) {
      for (let i = 1; i <= remainingDays; i++) {
        days.push(new Date(year, month + 1, i));
      }
    }

    return days;
  };

  const getEventsForDate = (date: Date | null) => {
    if (!date) return [];
    return mockEvents.filter(event => 
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
    );
  };

  const isToday = (date: Date | null) => {
    if (!date) return false;
    const today = new Date(2025, 9, 17); // Current date is Oct 17, 2025
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  const isCurrentMonth = (date: Date | null) => {
    if (!date) return false;
    return date.getMonth() === currentDate.getMonth();
  };

  const previousMonth = () => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
    setCurrentDate(newDate);
    setSelectedMonth(getMonthYear(newDate));
  };

  const nextMonth = () => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
    setCurrentDate(newDate);
    setSelectedMonth(getMonthYear(newDate));
  };

  const goToToday = () => {
    const today = new Date(2025, 9, 17);
    setCurrentDate(today);
    setSelectedMonth(getMonthYear(today));
  };

  const days = getDaysInMonth(currentDate);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button 
          variant="outline" 
          size="icon"
          onClick={onBack}
          className="h-10 w-10 rounded-lg"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-semibold">My Calendar</h2>
          <p className="text-sm text-muted-foreground">View and manage your appointments</p>
        </div>
      </div>

      {/* Calendar Card */}
      <Card className="p-6">
        {/* Calendar Controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Select value={selectedMonth} onValueChange={(value) => setSelectedMonth(value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {monthNames.map((month, idx) => (
                  <SelectItem key={idx} value={`${month} 2025`}>
                    {month} 2025
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon" onClick={previousMonth}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={nextMonth}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <Button variant="outline" onClick={goToToday}>
            Today
          </Button>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {/* Day Headers */}
          {daysOfWeek.map((day) => (
            <div
              key={day}
              className="text-center py-2 text-sm font-medium text-muted-foreground"
            >
              {day}
            </div>
          ))}

          {/* Calendar Days */}
          {days.map((date, index) => {
            const events = getEventsForDate(date);
            const isTodayDate = isToday(date);
            const isCurrentMonthDate = isCurrentMonth(date);

            return (
              <div
                key={index}
                className={`
                  min-h-[120px] p-2 border rounded-lg
                  ${isTodayDate ? 'border-2 border-blue-500 bg-blue-50/30 dark:bg-blue-950/20' : 'border-border'}
                  ${!isCurrentMonthDate ? 'bg-muted/30' : 'bg-background'}
                  hover:bg-muted/50 transition-colors
                `}
              >
                <div className={`text-sm mb-2 ${!isCurrentMonthDate ? 'text-muted-foreground' : ''}`}>
                  {date?.getDate()}
                </div>
                <div className="space-y-1">
                  {events.map((event) => (
                    <div
                      key={event.id}
                      className={`
                        text-xs px-2 py-1 rounded border cursor-pointer
                        hover:shadow-sm transition-shadow
                        ${eventColors[event.type]}
                      `}
                      onClick={() => {
                        if (event.type === 'follow-up') {
                          onNavigateToTasks();
                        } else if (event.type === 'consultation') {
                          if (onNavigateToConsultation) {
                            onNavigateToConsultation();
                          }
                        } else if (event.type === 'lab-review') {
                          if (onNavigateToOrders) {
                            onNavigateToOrders();
                          }
                        } else if (event.type === 'new-patient') {
                          if (onNavigateToEmergency) {
                            onNavigateToEmergency();
                          }
                        }
                      }}
                    >
                      {event.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
