import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Label } from "../../ui/label";
import { Textarea } from "../../ui/textarea";
import { Separator } from "../../ui/separator";
import { 
  Eye, 
  Download, 
  Clock, 
  Send, 
  CheckCircle, 
  X,
  Calendar,
  User,
  TestTube,
  Scan,
  UserCheck,
  FileText,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { useState } from "react";

interface Order {
  id: string;
  type: "lab" | "imaging" | "referral";
  name: string;
  priority: "routine" | "urgent";
  status: "pending" | "in_progress" | "completed" | "released";
  orderedDate: string;
  notes: string;
  patient: string;
  results?: string;
  resultUrl?: string;
}

interface ViewOrderModalProps {
  open: boolean;
  onClose: () => void;
  order: Order | null;
}

interface TrackOrderModalProps {
  open: boolean;
  onClose: () => void;
  order: Order | null;
}

interface SendReminderModalProps {
  open: boolean;
  onClose: () => void;
  order: Order | null;
}

export function ViewOrderModal({ open, onClose, order }: ViewOrderModalProps) {
  if (!order) return null;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "lab":
        return <TestTube className="w-5 h-5 text-blue-600" />;
      case "imaging":
        return <Scan className="w-5 h-5 text-purple-600" />;
      case "referral":
        return <UserCheck className="w-5 h-5 text-green-600" />;
      default:
        return <FileText className="w-5 h-5" />;
    }
  };

  const handleDownload = () => {
    toast.success(`Downloading results for ${order.name}`);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {getTypeIcon(order.type)}
            Order Details
          </DialogTitle>
          <DialogDescription>
            View complete details and results for this order
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Order Information */}
          <div className="bg-muted/50 p-4 rounded-lg">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Order Type</Label>
                <p className="font-medium capitalize">{order.type}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Test/Study Name</Label>
                <p className="font-medium">{order.name}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Patient</Label>
                <p className="font-medium">{order.patient}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Priority</Label>
                <Badge variant={order.priority === "urgent" ? "destructive" : "outline"}>
                  {order.priority === "urgent" && <AlertCircle className="w-3 h-3 mr-1" />}
                  {order.priority}
                </Badge>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Status</Label>
                <Badge variant={order.status === "completed" ? "default" : "secondary"}>
                  {order.status === "completed" && <CheckCircle className="w-3 h-3 mr-1" />}
                  {order.status}
                </Badge>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Ordered Date</Label>
                <p className="font-medium">{order.orderedDate}</p>
              </div>
            </div>
          </div>

          {/* Clinical Notes */}
          {order.notes && (
            <div>
              <h3 className="font-medium mb-2">Clinical Notes</h3>
              <div className="bg-muted/30 p-4 rounded-lg">
                <p className="text-sm leading-relaxed">{order.notes}</p>
              </div>
            </div>
          )}

          {/* Results */}
          {order.results && (
            <div>
              <h3 className="font-medium mb-2 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                Results
              </h3>
              <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900 p-4 rounded-lg">
                <p className="text-sm leading-relaxed">{order.results}</p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-between items-center pt-4 border-t">
            {order.status === "completed" && (
              <Button variant="outline" onClick={handleDownload}>
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            )}
            <Button onClick={onClose} className="ml-auto">
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function TrackOrderModal({ open, onClose, order }: TrackOrderModalProps) {
  if (!order) return null;

  const trackingSteps = [
    {
      status: "completed",
      title: "Order Placed",
      description: "Order submitted by provider",
      date: order.orderedDate,
      time: "09:30 AM"
    },
    {
      status: order.status === "pending" ? "pending" : "completed",
      title: "Order Received",
      description: order.type === "lab" ? "Lab received the order" : order.type === "imaging" ? "Imaging center received the order" : "Referral sent to specialist",
      date: order.status !== "pending" ? order.orderedDate : undefined,
      time: order.status !== "pending" ? "10:15 AM" : undefined
    },
    {
      status: order.status === "in_progress" || order.status === "completed" ? "completed" : "pending",
      title: "In Progress",
      description: order.type === "lab" ? "Sample being processed" : order.type === "imaging" ? "Imaging study in progress" : "Awaiting specialist appointment",
      date: order.status === "in_progress" || order.status === "completed" ? order.orderedDate : undefined,
      time: order.status === "in_progress" || order.status === "completed" ? "02:45 PM" : undefined
    },
    {
      status: order.status === "completed" ? "completed" : "pending",
      title: "Completed",
      description: "Results available for review",
      date: order.status === "completed" ? order.orderedDate : undefined,
      time: order.status === "completed" ? "04:30 PM" : undefined
    }
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Track Order
          </DialogTitle>
          <DialogDescription>
            Follow the progress of this order
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Order Summary */}
          <div className="bg-muted/50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Order</p>
                <p className="font-medium">{order.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Patient</p>
                <p className="font-medium">{order.patient}</p>
              </div>
              <Badge variant={order.status === "completed" ? "default" : "secondary"}>
                {order.status}
              </Badge>
            </div>
          </div>

          {/* Tracking Timeline */}
          <div className="space-y-4">
            {trackingSteps.map((step, index) => (
              <div key={index} className="flex gap-4">
                {/* Timeline Icon */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.status === "completed"
                        ? "bg-primary text-primary-foreground"
                        : step.status === "pending"
                        ? "bg-muted text-muted-foreground"
                        : "bg-muted"
                    }`}
                  >
                    {step.status === "completed" ? (
                      <CheckCircle className="w-4 h-4" />
                    ) : (
                      <Clock className="w-4 h-4" />
                    )}
                  </div>
                  {index < trackingSteps.length - 1 && (
                    <div
                      className={`w-0.5 h-12 ${
                        step.status === "completed" ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  )}
                </div>

                {/* Step Details */}
                <div className="flex-1 pb-8">
                  <h4 className="font-medium">{step.title}</h4>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                  {step.date && step.time && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {step.date} at {step.time}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end pt-4 border-t">
            <Button onClick={onClose}>Close</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function SendReminderModal({ open, onClose, order }: SendReminderModalProps) {
  const [message, setMessage] = useState("");

  if (!order) return null;

  const handleSendReminder = () => {
    if (!message.trim()) {
      toast.error("Please enter a reminder message");
      return;
    }

    toast.success(`Reminder sent for ${order.name}`);
    setMessage("");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Send className="w-5 h-5 text-primary" />
            Send Reminder
          </DialogTitle>
          <DialogDescription>
            Send a reminder notification about this pending order
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Order Information */}
          <div className="bg-muted/50 p-4 rounded-lg">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Order</Label>
                <p className="font-medium">{order.name}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Patient</Label>
                <p className="font-medium">{order.patient}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Type</Label>
                <p className="font-medium capitalize">{order.type}</p>
              </div>
              <div>
                <Label className="text-sm font-medium text-muted-foreground">Ordered Date</Label>
                <p className="font-medium">{order.orderedDate}</p>
              </div>
            </div>
          </div>

          {/* Reminder Message */}
          <div>
            <Label htmlFor="reminder-message">Reminder Message</Label>
            <Textarea
              id="reminder-message"
              placeholder="Add any specific instructions or urgency notes for the lab/imaging department..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-2 min-h-[120px]"
            />
            <p className="text-xs text-muted-foreground mt-2">
              This reminder will be sent to the {order.type === "lab" ? "laboratory" : order.type === "imaging" ? "imaging department" : "specialist"} via email and internal notification.
            </p>
          </div>

          {/* Pre-filled Templates */}
          <div>
            <Label className="mb-2 block">Quick Templates</Label>
            <div className="grid grid-cols-1 gap-2">
              <Button
                variant="outline"
                size="sm"
                className="justify-start h-auto py-2 text-left"
                onClick={() => setMessage("Urgent: Please prioritize this order. Patient needs results for follow-up consultation.")}
              >
                <span className="text-xs">Urgent Priority Template</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="justify-start h-auto py-2 text-left"
                onClick={() => setMessage("Gentle reminder: This order was placed on " + order.orderedDate + ". Please provide status update.")}
              >
                <span className="text-xs">Status Update Request</span>
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button variant="outline" onClick={onClose}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button onClick={handleSendReminder}>
              <Send className="w-4 h-4 mr-2" />
              Send Reminder
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
