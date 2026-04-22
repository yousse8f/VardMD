import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { ScrollArea } from "../ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Search, User, UserPlus, Phone, Mail, Activity } from "lucide-react";
import { cn } from "../ui/utils";

interface Patient {
  id: string;
  mrn: string;
  name: string;
  age: number;
  sex: 'Male' | 'Female';
  dateOfBirth: string;
  phone: string;
  email: string;
  address: string;
  bloodGroup: string;
  lastEncounter: string;
  totalEncounters: number;
  status: 'Active' | 'Inactive';
  photo?: string;
}

interface PatientSelectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPatientSelected: (patient: Patient) => void;
  excludePatientIds?: string[];
}

// Mock patient data - in real app this would come from API
const mockAllPatients: Patient[] = [
  {
    id: "P001",
    mrn: "MRN-001234",
    name: "Chioma Okoro",
    age: 34,
    sex: "Female",
    dateOfBirth: "1990-05-15",
    phone: "+234 803 456 7890",
    email: "chioma.okoro@email.com",
    address: "15 Adeola Odeku Street, Victoria Island, Lagos",
    bloodGroup: "O+",
    lastEncounter: "2025-10-08",
    totalEncounters: 12,
    status: "Active",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
  },
  {
    id: "P002",
    mrn: "MRN-001235",
    name: "Ahmed Bello",
    age: 45,
    sex: "Male",
    dateOfBirth: "1979-08-22",
    phone: "+234 805 123 4567",
    email: "ahmed.bello@email.com",
    address: "42 Admiralty Way, Lekki Phase 1, Lagos",
    bloodGroup: "A+",
    lastEncounter: "2025-10-07",
    totalEncounters: 8,
    status: "Active",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
  },
  {
    id: "P003",
    mrn: "MRN-001236",
    name: "Kemi Adeyemi",
    age: 28,
    sex: "Female",
    dateOfBirth: "1996-12-10",
    phone: "+234 807 890 1234",
    email: "kemi.adeyemi@email.com",
    address: "78 Fola Osibo Street, Lekki Phase 1, Lagos",
    bloodGroup: "B+",
    lastEncounter: "2025-10-06",
    totalEncounters: 15,
    status: "Active",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
  },
  {
    id: "P004",
    mrn: "MRN-001237",
    name: "Oluwaseun Nnamdi",
    age: 52,
    sex: "Male",
    dateOfBirth: "1972-03-18",
    phone: "+234 809 234 5678",
    email: "oluwaseun.nnamdi@email.com",
    address: "23 Ozumba Mbadiwe Avenue, Victoria Island, Lagos",
    bloodGroup: "AB+",
    lastEncounter: "2025-10-05",
    totalEncounters: 20,
    status: "Active",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"
  },
  {
    id: "P005",
    mrn: "MRN-001238",
    name: "Blessing Eze",
    age: 31,
    sex: "Female",
    dateOfBirth: "1993-07-25",
    phone: "+234 810 345 6789",
    email: "blessing.eze@email.com",
    address: "56 Awolowo Road, Ikoyi, Lagos",
    bloodGroup: "O-",
    lastEncounter: "2025-10-04",
    totalEncounters: 9,
    status: "Active",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop"
  },
  {
    id: "P006",
    mrn: "MRN-001239",
    name: "Ibrahim Yusuf",
    age: 38,
    sex: "Male",
    dateOfBirth: "1986-11-30",
    phone: "+234 811 456 7890",
    email: "ibrahim.yusuf@email.com",
    address: "12 Bourdillon Road, Ikoyi, Lagos",
    bloodGroup: "A-",
    lastEncounter: "2025-10-03",
    totalEncounters: 11,
    status: "Active",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop"
  },
  {
    id: "P007",
    mrn: "MRN-001240",
    name: "Ngozi Okonkwo",
    age: 42,
    sex: "Female",
    dateOfBirth: "1982-04-12",
    phone: "+234 812 567 8901",
    email: "ngozi.okonkwo@email.com",
    address: "89 Akin Adesola Street, Victoria Island, Lagos",
    bloodGroup: "B-",
    lastEncounter: "2025-10-02",
    totalEncounters: 14,
    status: "Active",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop"
  },
  {
    id: "P008",
    mrn: "MRN-001241",
    name: "Tunde Adebayo",
    age: 29,
    sex: "Male",
    dateOfBirth: "1995-09-08",
    phone: "+234 813 678 9012",
    email: "tunde.adebayo@email.com",
    address: "34 Adetokunbo Ademola Street, Victoria Island, Lagos",
    bloodGroup: "O+",
    lastEncounter: "2025-10-01",
    totalEncounters: 7,
    status: "Active",
    photo: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop"
  },
  {
    id: "P009",
    mrn: "MRN-001242",
    name: "Funmi Odunsi",
    age: 36,
    sex: "Female",
    dateOfBirth: "1988-06-20",
    phone: "+234 814 789 0123",
    email: "funmi.odunsi@email.com",
    address: "67 Glover Road, Ikoyi, Lagos",
    bloodGroup: "A+",
    lastEncounter: "2025-09-30",
    totalEncounters: 10,
    status: "Active",
    photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop"
  },
  {
    id: "P010",
    mrn: "MRN-001243",
    name: "Emeka Okafor",
    age: 47,
    sex: "Male",
    dateOfBirth: "1977-02-14",
    phone: "+234 815 890 1234",
    email: "emeka.okafor@email.com",
    address: "45 Norman Williams Street, Ikoyi, Lagos",
    bloodGroup: "B+",
    lastEncounter: "2025-09-29",
    totalEncounters: 18,
    status: "Active",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop"
  }
];

export function PatientSelectionDialog({
  open,
  onOpenChange,
  onPatientSelected,
  excludePatientIds = []
}: PatientSelectionDialogProps) {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter out already open patients
  const availablePatients = mockAllPatients.filter(
    patient => !excludePatientIds.includes(patient.id)
  );

  // Search filter
  const filteredPatients = availablePatients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.mrn.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.phone.includes(searchQuery)
  );

  const handleSelectPatient = (patient: Patient) => {
    onPatientSelected(patient);
    setSearchQuery("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-primary" />
            Add Patient to Medical History Tabs
          </DialogTitle>
          <DialogDescription>
            Search and select a patient to open their medical history in a new tab
          </DialogDescription>
        </DialogHeader>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, MRN, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Results Summary */}
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{filteredPatients.length} patient(s) available</span>
          {excludePatientIds.length > 0 && (
            <span>{excludePatientIds.length} already open</span>
          )}
        </div>

        {/* Patient List */}
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-2">
            {filteredPatients.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <User className="h-12 w-12 mx-auto mb-3 opacity-30" />
                <p>No patients found</p>
                <p className="text-sm mt-1">Try adjusting your search</p>
              </div>
            ) : (
              filteredPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-accent hover:border-primary transition-all cursor-pointer group"
                  onClick={() => handleSelectPatient(patient)}
                >
                  <Avatar className="h-14 w-14 flex-shrink-0">
                    <AvatarImage src={patient.photo} alt={patient.name} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {patient.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold truncate">{patient.name}</h4>
                      <Badge variant="outline" className="flex-shrink-0">
                        {patient.age}y • {patient.sex}
                      </Badge>
                      <Badge 
                        variant={patient.status === 'Active' ? 'default' : 'secondary'}
                        className="flex-shrink-0"
                      >
                        {patient.status}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        <span className="truncate">{patient.mrn}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        <span className="truncate">{patient.phone}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Activity className="h-3 w-3" />
                        <span className="truncate">{patient.totalEncounters} encounters</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="truncate">Blood: {patient.bloodGroup}</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    Select
                  </Button>
                </div>
              ))
            )}
          </div>
        </ScrollArea>

        <div className="flex justify-end pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
