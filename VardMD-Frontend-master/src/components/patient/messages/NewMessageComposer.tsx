import { useState } from "react";
import { Button } from "../../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../ui/card";
import { Input } from "../../ui/input";
import { Textarea } from "../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Badge } from "../../ui/badge";
import { 
  ArrowLeft,
  Send,
  Paperclip,
  User,
  Users,
  Pill,
  FlaskConical,
  Settings,
  CreditCard,
  CheckCircle
} from "lucide-react";

interface Recipient {
  id: string;
  name: string;
  role: 'provider' | 'nurse' | 'pharmacy' | 'lab' | 'admin';
  specialty?: string;
  location?: string;
  lastConsultation?: string;
}

interface NewMessageComposerProps {
  onBack: () => void;
  onSent: () => void;
}

// Mock recipients data
const mockRecipients: { [key: string]: Recipient[] } = {
  providers: [
    {
      id: "dr_001",
      name: "Dr. Adebayo Okafor",
      role: "provider",
      specialty: "Cardiology",
      location: "Lagos University Teaching Hospital",
      lastConsultation: "Aug 15, 2025"
    },
    {
      id: "dr_002",
      name: "Dr. Fatima Ibrahim",
      role: "provider",
      specialty: "General Practice",
      location: "Eko Hospital",
      lastConsultation: "Aug 8, 2025"
    },
    {
      id: "dr_003",
      name: "Dr. Chukwuma Eze",
      role: "provider",
      specialty: "Endocrinology",
      location: "National Hospital Abuja",
      lastConsultation: "Aug 1, 2025"
    }
  ],
  nurses: [
    {
      id: "nurse_001",
      name: "Nurse Fatima Abubakar",
      role: "nurse",
      specialty: "Care Coordinator",
      location: "Lagos University Teaching Hospital"
    },
    {
      id: "nurse_002",
      name: "Nurse Kemi Adeleke",
      role: "nurse",
      specialty: "Diabetes Educator",
      location: "Eko Hospital"
    }
  ],
  pharmacy: [
    {
      id: "pharmacy_001",
      name: "HealthPlus Pharmacy",
      role: "pharmacy",
      location: "Victoria Island, Lagos"
    },
    {
      id: "pharmacy_002",
      name: "MedPlus Pharmacy",
      role: "pharmacy",
      location: "Ikeja, Lagos"
    },
    {
      id: "pharmacy_003",
      name: "Mega Pharmacy",
      role: "pharmacy",
      location: "Abuja"
    }
  ],
  lab: [
    {
      id: "lab_001",
      name: "Lagos Medical Laboratory",
      role: "lab",
      location: "Victoria Island, Lagos"
    },
    {
      id: "lab_002",
      name: "Abuja Diagnostic Center",
      role: "lab",
      location: "Wuse II, Abuja"
    }
  ],
  admin: [
    {
      id: "admin_001",
      name: "Billing Department",
      role: "admin",
      specialty: "Payment & Insurance",
      location: "Customer Service"
    },
    {
      id: "admin_002",
      name: "Technical Support",
      role: "admin",
      specialty: "App & Platform Issues",
      location: "IT Support"
    }
  ]
};

const quickTemplates = [
  {
    id: "appointment",
    title: "Schedule Appointment",
    body: "I would like to schedule an appointment. Please let me know your available times."
  },
  {
    id: "prescription",
    title: "Prescription Refill",
    body: "I need to refill my prescription. Please let me know the status and next steps."
  },
  {
    id: "lab_results",
    title: "Lab Results Question",
    body: "I have questions about my recent lab results. Could we discuss them?"
  },
  {
    id: "billing",
    title: "Billing Inquiry",
    body: "I have a question about my recent bill. Please help me understand the charges."
  }
];

export function NewMessageComposer({ onBack, onSent }: NewMessageComposerProps) {
  const [step, setStep] = useState<'category' | 'recipient' | 'compose'>('category');
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedRecipient, setSelectedRecipient] = useState<Recipient | null>(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);
  const [attachments, setAttachments] = useState<string[]>([]);

  const categories = [
    { id: "providers", label: "My Providers", icon: User, description: "Doctors you've consulted with" },
    { id: "nurses", label: "Nursing Team", icon: Users, description: "Care coordinators and nurses" },
    { id: "pharmacy", label: "Pharmacy", icon: Pill, description: "Prescription and medication questions" },
    { id: "lab", label: "Lab/Imaging", icon: FlaskConical, description: "Test results and lab questions" },
    { id: "admin", label: "Admin", icon: Settings, description: "Billing, technical support, and general inquiries" }
  ];

  const getCategoryIcon = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category?.icon || User;
  };

  const handleSendMessage = () => {
    if (selectedRecipient && subject && message) {
      // Handle message sending logic here
      console.log("Sending message to:", selectedRecipient.name);
      console.log("Subject:", subject);
      console.log("Message:", message);
      console.log("Urgent:", isUrgent);
      
      onSent();
    }
  };

  const applyTemplate = (template: typeof quickTemplates[0]) => {
    setSubject(template.title);
    setMessage(template.body);
  };

  if (step === 'category') {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={onBack} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Messages
          </Button>
        </div>

        <div>
          <h1>New Message</h1>
          <p className="text-muted-foreground">Choose who you'd like to contact</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const recipients = mockRecipients[category.id] || [];
            
            return (
              <Card 
                key={category.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => {
                  setSelectedCategory(category.id);
                  setStep('recipient');
                }}
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-medium mb-2">{category.label}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{category.description}</p>
                  <Badge variant="secondary">{recipients.length} available</Badge>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  if (step === 'recipient') {
    const recipients = mockRecipients[selectedCategory] || [];
    const Icon = getCategoryIcon(selectedCategory);

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setStep('category')} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Categories
          </Button>
        </div>

        <div>
          <h1 className="flex items-center gap-2">
            <Icon className="h-6 w-6" />
            Choose Recipient
          </h1>
          <p className="text-muted-foreground">Select who you want to message</p>
        </div>

        <div className="space-y-4">
          {recipients.map((recipient) => (
            <Card 
              key={recipient.id}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => {
                setSelectedRecipient(recipient);
                setStep('compose');
              }}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-medium">{recipient.name}</h3>
                    {recipient.specialty && (
                      <p className="text-sm text-muted-foreground">{recipient.specialty}</p>
                    )}
                    <p className="text-sm text-muted-foreground">{recipient.location}</p>
                    {recipient.lastConsultation && (
                      <p className="text-xs text-muted-foreground">
                        Last consultation: {recipient.lastConsultation}
                      </p>
                    )}
                  </div>

                  <div className="text-right">
                    <Badge variant="outline">Available</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (step === 'compose' && selectedRecipient) {
    const Icon = getCategoryIcon(selectedCategory);

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => setStep('recipient')} className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Change Recipient
          </Button>
        </div>

        {/* Recipient Info */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Sending to: {selectedRecipient.name}</h3>
                {selectedRecipient.specialty && (
                  <p className="text-sm text-muted-foreground">{selectedRecipient.specialty}</p>
                )}
                <p className="text-sm text-muted-foreground">{selectedRecipient.location}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Templates */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Templates</CardTitle>
            <CardDescription>Start with a common message type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {quickTemplates.map((template) => (
                <Button
                  key={template.id}
                  variant="outline"
                  onClick={() => applyTemplate(template)}
                  className="justify-start h-auto p-3"
                >
                  <div className="text-left">
                    <div className="font-medium">{template.title}</div>
                    <div className="text-xs text-muted-foreground line-clamp-2">
                      {template.body}
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Message Composer */}
        <Card>
          <CardHeader>
            <CardTitle>Compose Message</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Subject</label>
              <Input
                placeholder="Enter message subject..."
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Message</label>
              <Textarea
                placeholder="Type your message here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="min-h-[120px]"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="gap-2">
                  <Paperclip className="h-4 w-4" />
                  Attach File
                </Button>
                {attachments.length > 0 && (
                  <Badge variant="secondary">{attachments.length} file(s)</Badge>
                )}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="urgent"
                  checked={isUrgent}
                  onChange={(e) => setIsUrgent(e.target.checked)}
                  className="rounded"
                />
                <label htmlFor="urgent" className="text-sm">
                  Mark as urgent
                </label>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={handleSendMessage}
                disabled={!subject || !message}
                className="gap-2"
              >
                <Send className="h-4 w-4" />
                Send Message
              </Button>
              <Button variant="outline" onClick={() => setStep('recipient')}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Privacy Notice */}
        <Card className="border-dashed">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-green-600" />
              Your messages are encrypted and HIPAA-compliant. Only you and the recipient can read them.
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
}