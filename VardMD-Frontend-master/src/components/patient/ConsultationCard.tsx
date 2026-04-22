import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { 
  Calendar, 
  Clock, 
  Video, 
  MessageSquare, 
  RefreshCw, 
  X,
  AlertCircle,
  CheckCircle2,
  Star
} from "lucide-react";
// Simple date formatting utility
const formatDate = (date: Date, formatStr: string) => {
  const options: Intl.DateTimeFormatOptions = {};
  
  if (formatStr.includes('MMM')) {
    options.month = 'short';
  }
  if (formatStr.includes('dd')) {
    options.day = '2-digit';
  }
  if (formatStr.includes('yyyy')) {
    options.year = 'numeric';
  }
  if (formatStr.includes('h:mm a')) {
    options.hour = 'numeric';
    options.minute = '2-digit';
    options.hour12 = true;
  }
  
  return new Intl.DateTimeFormat('en-US', options).format(date);
};

interface ConsultationCardProps {
  consultation: any;
  onSelect: () => void;
  onJoinVideo?: () => void;
  onReschedule?: () => void;
  onMessage?: () => void;
  onViewDetails?: () => void;
  onScheduleFollowUp?: () => void;
  showFollowupBanner?: boolean;
  hideReschedule?: boolean;
}

export function ConsultationCard({ 
  consultation, 
  onSelect, 
  onJoinVideo,
  onReschedule,
  onMessage,
  onViewDetails,
  onScheduleFollowUp,
  showFollowupBanner = false ,
  hideReschedule=false
}: ConsultationCardProps) {
  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
      case 'scheduled': 
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending': 
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'in-progress': 
        return 'bg-green-100 text-green-800 border-green-200';
      case 'completed': 
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'cancelled': 
        return 'bg-red-100 text-red-800 border-red-200';
      default: 
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };
  const getStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'confirmed':
      case 'scheduled': 
        return <CheckCircle2 className="w-3 h-3" />;
      case 'pending': 
        return <Clock className="w-3 h-3" />;
      case 'in-progress': 
        return <Video className="w-3 h-3" />;
      case 'completed': 
        return <CheckCircle2 className="w-3 h-3" />;
      case 'cancelled': 
        return <X className="w-3 h-3" />;
      default: 
        return <Clock className="w-3 h-3" />;
    }
  };
  const getStatusLabel = (status: string) => {
  switch (status?.toLowerCase()) {
    case "confirmed":
      return "Scheduled";
    case "completed":
      return "Past";
    case "pending":
      return "pending";
    case "in-progress":
      return "In Progress";
    case "cancelled":
      return "Cancelled";
    default:
      return status;
  }
};


  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0
    }).format(amount);
  };

  const isUpcoming = consultation.category === 'upcoming';
  const canJoinNow = consultation.status === 'in-progress';
  const isToday = consultation.scheduledTime.toDateString() === new Date().toDateString();
  
  return (
    <Card className={`cursor-pointer hover:shadow-md transition-shadow ${
      canJoinNow ? 'ring-2 ring-green-200 bg-green-50/30' : ''
    }`} onClick={onSelect}>
      {showFollowupBanner && (
        <div className="bg-orange-100 border-b border-orange-200 px-4 py-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-orange-600" />
            <span className="text-orange-800">Follow-up appointment recommended</span>
          </div>
        </div>
      )}
      
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          {/* Provider Avatar */}
          <Avatar className="h-12 w-12">
            <AvatarImage src={consultation.provider.photo} alt={consultation.provider.name} />
            <AvatarFallback>
              {consultation.provider.name.split(' ').map((n: string) => n[0]).join('')}
            </AvatarFallback>
          </Avatar>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="truncate">{consultation.provider.name}</h3>
                <p className="text-muted-foreground">{consultation.provider.specialty}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-muted-foreground">{consultation.provider.rating}</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{consultation.provider.location}</span>
                </div>
              </div>
              
              <Badge 
                    variant="outline" 
                    className={`${getStatusColor(consultation.status)} flex items-center gap-1`}
                  >
                    {getStatusIcon(consultation.status)}
                    {getStatusLabel(consultation.status)}
                  </Badge>

            </div>

            {/* Date and Time */}
            <div className="flex items-center gap-4 text-muted-foreground mb-2">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(consultation.scheduledTime, 'MMM dd, yyyy')}</span>
                {isToday && <Badge variant="secondary" className="ml-1">Today</Badge>}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{formatDate(consultation.scheduledTime, 'h:mm a')}</span>
              </div>
            </div>

            {/* Consultation Type and Amount */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{consultation.type}</Badge>
                <span className="text-muted-foreground">
                  {formatCurrency(consultation.amount, consultation.currency)}
                </span>
              </div>
            </div>

            {/* Reason for Visit */}
            <p className="text-muted-foreground mb-3 line-clamp-2">
              {consultation.reasonForVisit}
            </p>

            {/* Action Buttons */}
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              {canJoinNow && (
                <Button 
                  size="sm" 
                  className="bg-green-600 hover:bg-green-700"
                  onClick={onJoinVideo}
                >
                  <Video className="w-4 h-4 mr-1" />
                  Join Now
                </Button>
              )}
              
              {consultation.status === 'confirmed' && !canJoinNow && (
                <>
                  {!hideReschedule && onReschedule && (
                    <Button variant="outline" size="sm" onClick={onReschedule}>
                      <RefreshCw className="w-4 h-4 mr-1" />
                      Reschedule
                    </Button>
                  )}
                  <Button variant="outline" size="sm" onClick={onMessage}>
                    <MessageSquare className="w-4 h-4 mr-1" />
                    Message
                  </Button>
                </>
              )}
              
              {consultation.status === 'completed' && !showFollowupBanner && (
                <Button variant="outline" size="sm" onClick={onViewDetails}>
                  View Details
                </Button>
              )}

              {showFollowupBanner && (
                <>
                  <Button variant="outline" size="sm" onClick={onViewDetails}>
                    View Details
                  </Button>
                  <Button size="sm" className="bg-orange-600 hover:bg-orange-700" onClick={onScheduleFollowUp}>
                    Schedule Follow-up
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}