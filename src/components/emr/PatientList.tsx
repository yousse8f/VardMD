import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "../ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Calendar } from "../ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import {
  Users,
  Grid3x3,
  List,
  Search,
  Filter,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Calendar as CalendarIcon,
  X,
  FileText,
  User,
  Phone,
  Mail,
  MapPin,
  Activity,
  Eye,
  Stethoscope,
  ClipboardList
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "../ui/utils";
import { PatientTabsManager } from "./PatientTabsManager";

type ViewMode = 'table' | 'card';
type SortField = 'name' | 'age' | 'sex' | 'lastEncounter' | 'mrn';
type SortDirection = 'asc' | 'desc';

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
}

interface Encounter {
  id: string;
  section: string;
  dateEntered: string;
  careProvider: string;
  encounterType: string;
  description: string;
}

interface ActiveFilters {
  name?: string;
  sex?: string;
  ageRange?: { min: number; max: number };
  dateRange?: { from: Date; to: Date };
}

export function PatientList() {
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [activeFilters, setActiveFilters] = useState<ActiveFilters>({});
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showEncounterModal, setShowEncounterModal] = useState(false);
  const [dateFrom, setDateFrom] = useState<Date>();
  const [dateTo, setDateTo] = useState<Date>();
  const [openPatientTabs, setOpenPatientTabs] = useState<Patient[]>([]);
  const [showTabView, setShowTabView] = useState(false);

  // Mock patient data - in real app this would come from API
  const mockPatients: Patient[] = [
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
      status: "Active"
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
      status: "Active"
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
      status: "Active"
    },
    {
      id: "P004",
      mrn: "MRN-001237",
      name: "Emeka Okafor",
      age: 52,
      sex: "Male",
      dateOfBirth: "1972-03-18",
      phone: "+234 809 234 5678",
      email: "emeka.okafor@email.com",
      address: "23 Bourdillon Road, Ikoyi, Lagos",
      bloodGroup: "AB+",
      lastEncounter: "2025-10-05",
      totalEncounters: 20,
      status: "Active"
    },
    {
      id: "P005",
      mrn: "MRN-001238",
      name: "Fatima Hassan",
      age: 41,
      sex: "Female",
      dateOfBirth: "1983-07-25",
      phone: "+234 810 567 8901",
      email: "fatima.hassan@email.com",
      address: "56 Glover Road, Ikoyi, Lagos",
      bloodGroup: "O-",
      lastEncounter: "2025-10-04",
      totalEncounters: 6,
      status: "Active"
    },
    {
      id: "P006",
      mrn: "MRN-001239",
      name: "Oluwaseun Afolabi",
      age: 36,
      sex: "Male",
      dateOfBirth: "1988-11-30",
      phone: "+234 812 678 9012",
      email: "seun.afolabi@email.com",
      address: "91 Awolowo Road, Ikoyi, Lagos",
      bloodGroup: "A-",
      lastEncounter: "2025-09-28",
      totalEncounters: 9,
      status: "Active"
    },
    {
      id: "P007",
      mrn: "MRN-001240",
      name: "Blessing Eze",
      age: 29,
      sex: "Female",
      dateOfBirth: "1995-02-14",
      phone: "+234 813 789 0123",
      email: "blessing.eze@email.com",
      address: "34 Saka Tinubu Street, Victoria Island, Lagos",
      bloodGroup: "B-",
      lastEncounter: "2025-09-25",
      totalEncounters: 4,
      status: "Inactive"
    },
    {
      id: "P008",
      mrn: "MRN-001241",
      name: "Ibrahim Musa",
      age: 58,
      sex: "Male",
      dateOfBirth: "1966-09-08",
      phone: "+234 814 890 1234",
      email: "ibrahim.musa@email.com",
      address: "67 Ozumba Mbadiwe Avenue, Victoria Island, Lagos",
      bloodGroup: "O+",
      lastEncounter: "2025-09-20",
      totalEncounters: 25,
      status: "Active"
    }
  ];

  // Mock encounter data - filtered by selected patient and date range
  const getMockEncounters = (patientId: string): Encounter[] => {
    const baseEncounters: Record<string, Encounter[]> = {
      "P001": [
        {
          id: "E001",
          section: "Latest Vitals",
          dateEntered: "2025-10-08 09:30",
          careProvider: "Nurse Grace Obi",
          encounterType: "Vital Signs Recording",
          description: "BP: 120/80, HR: 72, Temp: 36.8°C"
        },
        {
          id: "E002",
          section: "Clinical Notes",
          dateEntered: "2025-10-08 10:15",
          careProvider: "Dr. Adebayo Ogundimu",
          encounterType: "Consultation",
          description: "Follow-up visit for hypertension management"
        },
        {
          id: "E003",
          section: "Prescriptions",
          dateEntered: "2025-10-08 10:45",
          careProvider: "Dr. Adebayo Ogundimu",
          encounterType: "Prescription",
          description: "Amlodipine 5mg once daily"
        },
        {
          id: "E004",
          section: "Investigations",
          dateEntered: "2025-10-05 14:20",
          careProvider: "Dr. Fatima Hassan",
          encounterType: "Lab Order",
          description: "Lipid profile and Fasting blood sugar"
        },
        {
          id: "E005",
          section: "Medical Reports",
          dateEntered: "2025-10-06 11:30",
          careProvider: "Dr. Fatima Hassan",
          encounterType: "Lab Results",
          description: "All parameters within normal range"
        }
      ],
      "P002": [
        {
          id: "E006",
          section: "Latest Vitals",
          dateEntered: "2025-10-07 08:45",
          careProvider: "Nurse Blessing Nwosu",
          encounterType: "Vital Signs Recording",
          description: "BP: 135/85, HR: 78, Temp: 37.0°C"
        },
        {
          id: "E007",
          section: "Diagnosis",
          dateEntered: "2025-10-07 09:30",
          careProvider: "Dr. Emeka Okafor",
          encounterType: "Diagnosis",
          description: "Type 2 Diabetes Mellitus"
        },
        {
          id: "E008",
          section: "Treatment Plans",
          dateEntered: "2025-10-07 10:00",
          careProvider: "Dr. Emeka Okafor",
          encounterType: "Treatment Plan",
          description: "Lifestyle modification and medication management"
        }
      ],
      "P003": [
        {
          id: "E009",
          section: "Procedures",
          dateEntered: "2025-10-06 15:00",
          careProvider: "Dr. Chioma Nnamdi",
          encounterType: "Minor Procedure",
          description: "Wound debridement and dressing"
        },
        {
          id: "E010",
          section: "Clinical Notes",
          dateEntered: "2025-10-06 15:30",
          careProvider: "Dr. Chioma Nnamdi",
          encounterType: "Follow-up",
          description: "Post-procedure assessment - healing well"
        }
      ]
    };

    let encounters = baseEncounters[patientId] || [];

    // Filter by date range if specified
    if (activeFilters.dateRange?.from && activeFilters.dateRange?.to) {
      encounters = encounters.filter(encounter => {
        const encounterDate = new Date(encounter.dateEntered);
        return encounterDate >= activeFilters.dateRange!.from && 
               encounterDate <= activeFilters.dateRange!.to;
      });
    }

    // Sort by date (newest first)
    return encounters.sort((a, b) => 
      new Date(b.dateEntered).getTime() - new Date(a.dateEntered).getTime()
    );
  };

  // Filter and sort patients
  const getFilteredAndSortedPatients = () => {
    let filtered = mockPatients;

    // Apply search query
    if (searchQuery) {
      filtered = filtered.filter(patient => 
        patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.mrn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        patient.phone.includes(searchQuery)
      );
    }

    // Apply sex filter
    if (activeFilters.sex) {
      filtered = filtered.filter(patient => patient.sex === activeFilters.sex);
    }

    // Apply age range filter
    if (activeFilters.ageRange) {
      filtered = filtered.filter(patient => 
        patient.age >= activeFilters.ageRange!.min && 
        patient.age <= activeFilters.ageRange!.max
      );
    }

    // Apply date range filter for last encounter
    if (activeFilters.dateRange?.from && activeFilters.dateRange?.to) {
      filtered = filtered.filter(patient => {
        const lastEncounterDate = new Date(patient.lastEncounter);
        return lastEncounterDate >= activeFilters.dateRange!.from && 
               lastEncounterDate <= activeFilters.dateRange!.to;
      });
    }

    // Sort
    filtered.sort((a, b) => {
      let aVal: any = a[sortField];
      let bVal: any = b[sortField];

      if (sortField === 'lastEncounter') {
        aVal = new Date(aVal).getTime();
        bVal = new Date(bVal).getTime();
      }

      if (sortDirection === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    return filtered;
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleApplyDateFilter = () => {
    if (dateFrom && dateTo) {
      setActiveFilters({
        ...activeFilters,
        dateRange: { from: dateFrom, to: dateTo }
      });
    }
  };

  const handleClearDateFilter = () => {
    setDateFrom(undefined);
    setDateTo(undefined);
    const { dateRange, ...rest } = activeFilters;
    setActiveFilters(rest);
  };

  const handleViewEncounters = (patient: Patient) => {
    setSelectedPatient(patient);
    setShowEncounterModal(true);
  };

  const handleOpenPatientHistory = (patient: Patient) => {
    setOpenPatientTabs([patient]);
    setShowTabView(true);
  };

  const handleBackToPatientList = () => {
    setShowTabView(false);
    setOpenPatientTabs([]);
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ArrowUpDown className="ml-2 h-4 w-4 text-muted-foreground" />;
    }
    return sortDirection === 'asc' ? 
      <ArrowUp className="ml-2 h-4 w-4 text-primary" /> : 
      <ArrowDown className="ml-2 h-4 w-4 text-primary" />;
  };

  const filteredPatients = getFilteredAndSortedPatients();

  // Show tab view if patient history is opened
  if (showTabView) {
    return (
      <PatientTabsManager
        initialPatients={openPatientTabs}
        onBack={handleBackToPatientList}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="mb-2">Patient List</h1>
        <p className="text-muted-foreground">
          Comprehensive patient directory with advanced filtering and sorting
        </p>
      </div>

      {/* Controls */}
      <Card>
        <CardHeader>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <CardTitle>
                {filteredPatients.length} Patient{filteredPatients.length !== 1 ? 's' : ''}
              </CardTitle>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'table' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('table')}
              >
                <List className="h-4 w-4 mr-2" />
                Table
              </Button>
              <Button
                variant={viewMode === 'card' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('card')}
              >
                <Grid3x3 className="h-4 w-4 mr-2" />
                Cards
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, MRN, email, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="h-4 w-4 mr-2" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </Button>

            {/* Active filter badges */}
            {activeFilters.sex && (
              <Badge variant="secondary" className="gap-1">
                Sex: {activeFilters.sex}
                <X 
                  className="h-3 w-3 cursor-pointer" 
                  onClick={() => {
                    const { sex, ...rest } = activeFilters;
                    setActiveFilters(rest);
                  }}
                />
              </Badge>
            )}
            {activeFilters.ageRange && (
              <Badge variant="secondary" className="gap-1">
                Age: {activeFilters.ageRange.min}-{activeFilters.ageRange.max}
                <X 
                  className="h-3 w-3 cursor-pointer" 
                  onClick={() => {
                    const { ageRange, ...rest } = activeFilters;
                    setActiveFilters(rest);
                  }}
                />
              </Badge>
            )}
            {activeFilters.dateRange && (
              <Badge variant="secondary" className="gap-1">
                Date: {format(activeFilters.dateRange.from, 'PP')} - {format(activeFilters.dateRange.to, 'PP')}
                <X 
                  className="h-3 w-3 cursor-pointer" 
                  onClick={handleClearDateFilter}
                />
              </Badge>
            )}
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 border rounded-lg bg-muted/50">
              {/* Sex Filter */}
              <div className="space-y-2">
                <label className="text-sm">Sex</label>
                <Select
                  value={activeFilters.sex || ''}
                  onValueChange={(value) => {
                    if (value === 'all') {
                      const { sex, ...rest } = activeFilters;
                      setActiveFilters(rest);
                    } else {
                      setActiveFilters({ ...activeFilters, sex: value });
                    }
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Age Range Filter */}
              <div className="space-y-2">
                <label className="text-sm">Age Range</label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={activeFilters.ageRange?.min || ''}
                    onChange={(e) => {
                      const min = parseInt(e.target.value) || 0;
                      setActiveFilters({
                        ...activeFilters,
                        ageRange: { 
                          min, 
                          max: activeFilters.ageRange?.max || 100 
                        }
                      });
                    }}
                  />
                  <Input
                    type="number"
                    placeholder="Max"
                    value={activeFilters.ageRange?.max || ''}
                    onChange={(e) => {
                      const max = parseInt(e.target.value) || 100;
                      setActiveFilters({
                        ...activeFilters,
                        ageRange: { 
                          min: activeFilters.ageRange?.min || 0,
                          max 
                        }
                      });
                    }}
                  />
                </div>
              </div>

              {/* Date Range Filter for Last Encounter */}
              <div className="space-y-2">
                <label className="text-sm">Last Encounter From</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left",
                        !dateFrom && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateFrom ? format(dateFrom, "PP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={dateFrom}
                      onSelect={setDateFrom}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <label className="text-sm">Last Encounter To</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left",
                        !dateTo && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateTo ? format(dateTo, "PP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={dateTo}
                      onSelect={setDateTo}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Apply Date Filter Button */}
              {(dateFrom || dateTo) && (
                <div className="md:col-span-2 lg:col-span-4 flex gap-2">
                  <Button 
                    onClick={handleApplyDateFilter}
                    disabled={!dateFrom || !dateTo}
                    size="sm"
                  >
                    Apply Date Filter
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={handleClearDateFilter}
                    size="sm"
                  >
                    Clear Date Filter
                  </Button>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Table View */}
      {viewMode === 'table' && (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort('mrn')}
                        className="h-8 px-2"
                      >
                        MRN
                        <SortIcon field="mrn" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort('name')}
                        className="h-8 px-2"
                      >
                        Patient Name
                        <SortIcon field="name" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort('age')}
                        className="h-8 px-2"
                      >
                        Age
                        <SortIcon field="age" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort('sex')}
                        className="h-8 px-2"
                      >
                        Sex
                        <SortIcon field="sex" />
                      </Button>
                    </TableHead>
                    <TableHead>Blood Group</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort('lastEncounter')}
                        className="h-8 px-2"
                      >
                        Last Encounter
                        <SortIcon field="lastEncounter" />
                      </Button>
                    </TableHead>
                    <TableHead>Total Encounters</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPatients.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={10} className="text-center text-muted-foreground py-8">
                        No patients found matching your criteria
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredPatients.map((patient) => (
                      <TableRow key={patient.id}>
                        <TableCell>{patient.mrn}</TableCell>
                        <TableCell>{patient.name}</TableCell>
                        <TableCell>{patient.age}</TableCell>
                        <TableCell>{patient.sex}</TableCell>
                        <TableCell>{patient.bloodGroup}</TableCell>
                        <TableCell>{patient.phone}</TableCell>
                        <TableCell>{format(new Date(patient.lastEncounter), 'PP')}</TableCell>
                        <TableCell>{patient.totalEncounters}</TableCell>
                        <TableCell>
                          <Badge variant={patient.status === 'Active' ? 'default' : 'secondary'}>
                            {patient.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="default"
                              size="sm"
                              onClick={() => handleOpenPatientHistory(patient)}
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              View History
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleViewEncounters(patient)}
                            >
                              <Activity className="h-4 w-4 mr-2" />
                              Encounters
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Card View */}
      {viewMode === 'card' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPatients.length === 0 ? (
            <Card className="md:col-span-2 lg:col-span-3">
              <CardContent className="text-center text-muted-foreground py-8">
                No patients found matching your criteria
              </CardContent>
            </Card>
          ) : (
            filteredPatients.map((patient) => (
              <Card key={patient.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{patient.name}</CardTitle>
                        <CardDescription>{patient.mrn}</CardDescription>
                      </div>
                    </div>
                    <Badge variant={patient.status === 'Active' ? 'default' : 'secondary'}>
                      {patient.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-muted-foreground">Age</p>
                      <p>{patient.age} years</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Sex</p>
                      <p>{patient.sex}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Blood Group</p>
                      <p>{patient.bloodGroup}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Encounters</p>
                      <p>{patient.totalEncounters}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <span>{patient.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="h-4 w-4" />
                      <span className="truncate">{patient.email}</span>
                    </div>
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span className="line-clamp-2">{patient.address}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-muted-foreground">Last Encounter</span>
                      <span className="text-sm">{format(new Date(patient.lastEncounter), 'PP')}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="default"
                        className="flex-1"
                        onClick={() => handleOpenPatientHistory(patient)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View History
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleViewEncounters(patient)}
                      >
                        <Activity className="h-4 w-4 mr-2" />
                        Encounters
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Encounter Details Modal */}
      <Dialog open={showEncounterModal} onOpenChange={setShowEncounterModal}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5 text-primary" />
              Condensed Patient Encounter History
            </DialogTitle>
            <DialogDescription>
              View comprehensive encounter history for the selected patient
            </DialogDescription>
          </DialogHeader>

          {/* Patient Info Section */}
          {selectedPatient && (
            <div className="space-y-2 pb-4 border-b">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span><strong>Patient:</strong> {selectedPatient.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  <span><strong>MRN:</strong> {selectedPatient.mrn}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="h-4 w-4" />
                  <span><strong>Total Encounters:</strong> {selectedPatient.totalEncounters}</span>
                </div>
              </div>
              {activeFilters.dateRange && (
                <div className="flex items-center gap-2 p-2 bg-primary/10 rounded-md">
                  <CalendarIcon className="h-4 w-4 text-primary" />
                  <span className="text-sm">
                    <strong>Filtered Date Range:</strong> {format(activeFilters.dateRange.from, 'PP')} - {format(activeFilters.dateRange.to, 'PP')}
                  </span>
                </div>
              )}
            </div>
          )}

          {selectedPatient && (
            <div className="mt-6 space-y-4">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Patient Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Age:</span>
                      <span>{selectedPatient.age} years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sex:</span>
                      <span>{selectedPatient.sex}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Blood Group:</span>
                      <span>{selectedPatient.bloodGroup}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge variant={selectedPatient.status === 'Active' ? 'default' : 'secondary'} className="text-xs">
                        {selectedPatient.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Phone className="h-3 w-3 text-muted-foreground" />
                      <span className="truncate">{selectedPatient.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-3 w-3 text-muted-foreground" />
                      <span className="truncate">{selectedPatient.email}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="h-3 w-3 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <span className="line-clamp-3">{selectedPatient.address}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Encounter Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Encounters:</span>
                      <span>{selectedPatient.totalEncounters}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Visit:</span>
                      <span>{format(new Date(selectedPatient.lastEncounter), 'PP')}</span>
                    </div>
                    {activeFilters.dateRange && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">In Range:</span>
                        <span>{getMockEncounters(selectedPatient.id).length}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Encounter Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Encounter Timeline</CardTitle>
                  <CardDescription>
                    Chronological record of all patient encounters
                    {activeFilters.dateRange && ' within selected date range'}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[180px]">Date & Time</TableHead>
                          <TableHead className="w-[150px]">Section</TableHead>
                          <TableHead className="w-[180px]">Care Provider</TableHead>
                          <TableHead className="w-[150px]">Encounter Type</TableHead>
                          <TableHead>Clinical Details</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {getMockEncounters(selectedPatient.id).length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                              <div className="flex flex-col items-center gap-2">
                                <FileText className="h-8 w-8 text-muted-foreground/50" />
                                <p>No encounters found for the selected criteria</p>
                                {activeFilters.dateRange && (
                                  <p className="text-sm">Try adjusting your date range</p>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        ) : (
                          getMockEncounters(selectedPatient.id).map((encounter, index) => (
                            <TableRow key={encounter.id} className="hover:bg-muted/50">
                              <TableCell className="align-top">
                                <div className="flex flex-col gap-1">
                                  <span className="font-medium">
                                    {format(new Date(encounter.dateEntered), 'PP')}
                                  </span>
                                  <span className="text-xs text-muted-foreground">
                                    {format(new Date(encounter.dateEntered), 'p')}
                                  </span>
                                  {index === 0 && (
                                    <Badge variant="outline" className="text-xs w-fit">Latest</Badge>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell className="align-top">
                                <div className="flex items-center gap-2">
                                  <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                                  <span className="text-sm">{encounter.section}</span>
                                </div>
                              </TableCell>
                              <TableCell className="align-top">
                                <div className="flex items-center gap-2">
                                  <Stethoscope className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                                  <span className="text-sm">{encounter.careProvider}</span>
                                </div>
                              </TableCell>
                              <TableCell className="align-top">
                                <Badge variant="secondary" className="text-xs">
                                  {encounter.encounterType}
                                </Badge>
                              </TableCell>
                              <TableCell className="align-top">
                                <p className="text-sm">{encounter.description}</p>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowEncounterModal(false)}
                >
                  Close
                </Button>
                <Button
                  onClick={() => {
                    setShowEncounterModal(false);
                    handleOpenPatientHistory(selectedPatient);
                  }}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View Full Medical History
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Patient Tabs Modal */}
      <Dialog open={showTabView} onOpenChange={setShowTabView}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Patient Tabs</DialogTitle>
            <DialogDescription>
              {openPatientTabs.length > 0 && (
                <div className="mt-2">
                  <p><strong>Patient:</strong> {openPatientTabs[0].name} ({openPatientTabs[0].mrn})</p>
                </div>
              )}
            </DialogDescription>
          </DialogHeader>

          {openPatientTabs.length > 0 && (
            <div className="mt-4">
              <PatientTabsManager patients={openPatientTabs} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}