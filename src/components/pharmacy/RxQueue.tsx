import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { 
  Search, 
  Filter, 
  Eye, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Pill, 
  User,
  UserCheck,
  Calendar,
  MessageSquare,
  Package,
  CreditCard,
  Phone,
  Mail,
  MapPin,
  FileText,
  RefreshCw,
  ArrowUpRight
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import type { Prescription } from "./PharmacyDashboard";

interface RxQueueProps {
  onPrescriptionSelect: (prescription: Prescription) => void;
  onViewChange: (view: 'queue' | 'clinical' | 'dispense' | 'notify') => void;
}

interface FilterState {
  status: string;
  priority: string;
  provider: string;
  dateRange: string;
  assignedPharmacist: string;
}

export function RxQueue({ onPrescriptionSelect, onViewChange }: RxQueueProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("pending");
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    status: "all",
    priority: "all", 
    provider: "all",
    dateRange: "all",
    assignedPharmacist: "all"
  });

  // Mock data with enhanced Nigerian healthcare context - updated with current dates
  const mockPrescriptions: Prescription[] = [
    {
      id: "RX-2024-001234",
      rxNumber: "RX001234",
      patientName: "Adunni Okafor",
      patientMrn: "MRN-001234",
      patientId: "pat-001",
      providerName: "Dr. Emeka Nwankwo",
      providerId: "prov-001",
      tenantId: "tenant-1",
      consultationId: "cons-001",
      encounterId: "enc-001",
      status: "pending",
      priority: "urgent",
      prescribedAt: "2024-12-04T09:15:00Z",
      allergies: ["Penicillin"],
      notes: "Patient has history of penicillin allergy - verify antibiotic choice",
      pharmacistNotes: "",
      insurance: {
        provider: "AIICO Insurance",
        policyNumber: "AII-2024-789123",
        coverage: 80
      },
      billingStatus: "pending",
      totalAmount: 45000,
      items: [
        {
          id: "item-001",
          prescriptionId: "RX-2024-001234",
          drugCode: "AMX500",
          drugName: "Amoxicillin",
          genericName: "Amoxicillin",
          strength: "500mg",
          form: "Capsules",
          dosage: "1 capsule",
          frequency: "TID",
          duration: "7 days",
          quantity: 21,
          quantityDispensed: 0,
          instructions: "Take with food. Complete the full course.",
          substitutable: true,
          unitPrice: 1500,
          totalPrice: 31500,
          formularyId: "form-001"
        },
        {
          id: "item-002",
          prescriptionId: "RX-2024-001234",
          drugCode: "PCT500",
          drugName: "Paracetamol",
          genericName: "Acetaminophen",
          strength: "500mg",
          form: "Tablets",
          dosage: "2 tablets",
          frequency: "QID PRN",
          duration: "5 days",
          quantity: 20,
          quantityDispensed: 0,
          instructions: "For fever and pain relief. Do not exceed 4g daily.",
          substitutable: true,
          unitPrice: 675,
          totalPrice: 13500,
          formularyId: "form-002"
        }
      ]
    },
    {
      id: "RX-2024-001235",
      rxNumber: "RX001235",
      patientName: "Chinedu Okoro",
      patientMrn: "MRN-001235",
      patientId: "pat-002",
      providerName: "Dr. Fatima Abdullahi",
      providerId: "prov-002",
      tenantId: "tenant-1",
      consultationId: "cons-002",
      encounterId: "enc-002",
      status: "validated",
      priority: "stat",
      prescribedAt: "2024-12-04T08:30:00Z",
      allergies: [],
      notes: "Confirmed malaria case - urgent dispensing required",
      pharmacistNotes: "",
      insurance: {
        provider: "NHIS",
        policyNumber: "NHIS-2024-456789",
        coverage: 100
      },
      billingStatus: "covered",
      totalAmount: 9000,
      items: [
        {
          id: "item-003",
          prescriptionId: "RX-2024-001235",
          drugCode: "ART480",
          drugName: "Artemether/Lumefantrine",
          genericName: "Coartem",
          strength: "80mg/480mg",
          form: "Tablets",
          dosage: "4 tablets",
          frequency: "Twice daily",
          duration: "3 days",
          quantity: 6,
          quantityDispensed: 0,
          instructions: "Take with fatty food. Complete full course.",
          substitutable: false,
          unitPrice: 1500,
          totalPrice: 9000,
          formularyId: "form-003"
        }
      ]
    },
    {
      id: "RX-2024-001236",
      rxNumber: "RX001236",
      patientName: "Blessing Adebayo",
      patientMrn: "MRN-001236",
      patientId: "pat-003",
      providerName: "Dr. Kemi Adeola",
      providerId: "prov-003",
      tenantId: "tenant-1",
      consultationId: "cons-003",
      encounterId: "enc-003",
      status: "dispensed",
      priority: "routine",
      prescribedAt: "2024-12-03T16:20:00Z",
      validatedAt: "2024-12-03T17:15:00Z",
      dispensedAt: "2024-12-03T17:30:00Z",
      validatedBy: "pharm-001",
      dispensedBy: "pharm-001",
      allergies: ["Sulfa drugs"],
      notes: "Iron deficiency anemia treatment",
      pharmacistNotes: "Patient counseled on taking iron with vitamin C",
      insurance: {
        provider: "Leadway Assurance",
        policyNumber: "LEA-2024-123456",
        coverage: 70
      },
      billingStatus: "paid",
      totalAmount: 3750,
      items: [
        {
          id: "item-004",
          prescriptionId: "RX-2024-001236",
          drugCode: "FER200",
          drugName: "Ferrous Sulfate",
          genericName: "Iron Supplement",
          strength: "200mg",
          form: "Tablets",
          dosage: "1 tablet",
          frequency: "Once daily",
          duration: "30 days",
          quantity: 30,
          quantityDispensed: 30,
          instructions: "Take on empty stomach with vitamin C. May cause dark stools.",
          substitutable: true,
          unitPrice: 35,
          totalPrice: 1050,
          formularyId: "form-004"
        },
        {
          id: "item-005",
          prescriptionId: "RX-2024-001236",
          drugCode: "FOL5",
          drugName: "Folic Acid",
          genericName: "Folic Acid",
          strength: "5mg",
          form: "Tablets",
          dosage: "1 tablet",
          frequency: "Once daily",
          duration: "30 days",
          quantity: 30,
          quantityDispensed: 30,
          instructions: "Take with iron supplement for enhanced absorption.",
          substitutable: true,
          unitPrice: 90,
          totalPrice: 2700,
          formularyId: "form-005"
        }
      ]
    },
    {
      id: "RX-2024-001237",
      rxNumber: "RX001237",
      patientName: "Tunde Agbaje",
      patientMrn: "MRN-001237",
      patientId: "pat-004",
      providerName: "Dr. Amina Yusuf",
      providerId: "prov-004",
      tenantId: "tenant-1",
      consultationId: "cons-004",
      encounterId: "enc-004",
      status: "pending",
      priority: "routine",
      prescribedAt: "2024-12-04T10:30:00Z",
      allergies: [],
      notes: "Hypertension management - new patient",
      pharmacistNotes: "",
      insurance: {
        provider: "AXA Mansard",
        policyNumber: "AXA-2024-987654",
        coverage: 75
      },
      billingStatus: "pending",
      totalAmount: 4050,
      items: [
        {
          id: "item-006",
          prescriptionId: "RX-2024-001237",
          drugCode: "AML5",
          drugName: "Amlodipine",
          genericName: "Amlodipine Besylate",
          strength: "5mg",
          form: "Tablets",
          dosage: "1 tablet",
          frequency: "Once daily",
          duration: "30 days",
          quantity: 30,
          quantityDispensed: 0,
          instructions: "Take at the same time each day. Monitor blood pressure.",
          substitutable: true,
          unitPrice: 60,
          totalPrice: 1800,
          formularyId: "form-006"
        },
        {
          id: "item-007",
          prescriptionId: "RX-2024-001237",
          drugCode: "LIS10",
          drugName: "Lisinopril",
          genericName: "Lisinopril",
          strength: "10mg",
          form: "Tablets",
          dosage: "1 tablet",
          frequency: "Once daily",
          duration: "30 days",
          quantity: 30,
          quantityDispensed: 0,
          instructions: "Monitor for dry cough. Check kidney function regularly.",
          substitutable: true,
          unitPrice: 75,
          totalPrice: 2250,
          formularyId: "form-007"
        }
      ]
    },
    // Additional prescriptions to populate the queue
    {
      id: "RX-2024-001238",
      rxNumber: "RX001238",
      patientName: "Fatima Mohammed",
      patientMrn: "MRN-001238",
      patientId: "pat-005",
      providerName: "Dr. Yusuf Ahmed",
      providerId: "prov-005",
      tenantId: "tenant-1",
      consultationId: "cons-005",
      encounterId: "enc-005",
      status: "queried",
      priority: "urgent",
      prescribedAt: "2024-12-04T14:45:00Z",
      allergies: ["NSAIDs", "Codeine"],
      notes: "Post-operative pain management. Patient allergic to NSAIDs",
      pharmacistNotes: "Queried for alternative pain management - awaiting provider response",
      insurance: {
        provider: "Custodian Life Assurance",
        policyNumber: "CLA-2024-112233",
        coverage: 85
      },
      billingStatus: "pending",
      totalAmount: 18750,
      items: [
        {
          id: "item-008",
          prescriptionId: "RX-2024-001238",
          drugCode: "TRA50",
          drugName: "Tramadol",
          genericName: "Tramadol HCl",
          strength: "50mg",
          form: "Capsules",
          dosage: "1-2 capsules",
          frequency: "QID PRN",
          duration: "7 days",
          quantity: 28,
          quantityDispensed: 0,
          instructions: "For severe pain only. Do not exceed 8 capsules daily.",
          substitutable: true,
          unitPrice: 450,
          totalPrice: 12600,
          formularyId: "form-008"
        },
        {
          id: "item-009",
          prescriptionId: "RX-2024-001238",
          drugCode: "OMP20",
          drugName: "Omeprazole",
          genericName: "Omeprazole",
          strength: "20mg",
          form: "Capsules",
          dosage: "1 capsule",
          frequency: "Once daily",
          duration: "14 days",
          quantity: 14,
          quantityDispensed: 0,
          instructions: "Take 30 minutes before breakfast.",
          substitutable: true,
          unitPrice: 225,
          totalPrice: 3150,
          formularyId: "form-009"
        },
        {
          id: "item-010",
          prescriptionId: "RX-2024-001238",
          drugCode: "DOC100",
          drugName: "Docusate Sodium",
          genericName: "Docusate Sodium",
          strength: "100mg",
          form: "Capsules",
          dosage: "1 capsule",
          frequency: "Twice daily",
          duration: "10 days",
          quantity: 20,
          quantityDispensed: 0,
          instructions: "Stool softener. Take with plenty of water.",
          substitutable: true,
          unitPrice: 150,
          totalPrice: 3000,
          formularyId: "form-010"
        }
      ]
    },
    {
      id: "RX-2024-001239",
      rxNumber: "RX001239",
      patientName: "Ibrahim Hassan",
      patientMrn: "MRN-001239",
      patientId: "pat-006",
      providerName: "Dr. Ngozi Eze",
      providerId: "prov-006",
      tenantId: "tenant-1",
      consultationId: "cons-006",
      encounterId: "enc-006",
      status: "validated",
      priority: "stat",
      prescribedAt: "2024-12-04T16:20:00Z",
      validatedAt: "2024-12-04T16:45:00Z",
      validatedBy: "pharm-002",
      allergies: [],
      notes: "Diabetic ketoacidosis - critical condition",
      pharmacistNotes: "Verified insulin calculations and emergency protocol",
      insurance: {
        provider: "NHIS",
        policyNumber: "NHIS-2024-998877",
        coverage: 100
      },
      billingStatus: "covered",
      totalAmount: 15450,
      items: [
        {
          id: "item-011",
          prescriptionId: "RX-2024-001239",
          drugCode: "INS10",
          drugName: "Human Insulin (Regular)",
          genericName: "Insulin Human",
          strength: "100IU/ml",
          form: "Vial",
          dosage: "As per sliding scale",
          frequency: "PRN",
          duration: "48 hours",
          quantity: 2,
          quantityDispensed: 0,
          instructions: "For IV administration only. Monitor blood glucose hourly.",
          substitutable: false,
          unitPrice: 4500,
          totalPrice: 9000,
          formularyId: "form-011"
        },
        {
          id: "item-012",
          prescriptionId: "RX-2024-001239",
          drugCode: "POT20",
          drugName: "Potassium Chloride",
          genericName: "Potassium Chloride",
          strength: "20mEq",
          form: "Injection",
          dosage: "20mEq",
          frequency: "TID",
          duration: "2 days",
          quantity: 6,
          quantityDispensed: 0,
          instructions: "Dilute in 100ml normal saline. Infuse over 2 hours.",
          substitutable: false,
          unitPrice: 750,
          totalPrice: 4500,
          formularyId: "form-012"
        },
        {
          id: "item-013",
          prescriptionId: "RX-2024-001239",
          drugCode: "GLU5",
          drugName: "Dextrose 5%",
          genericName: "Dextrose",
          strength: "5%",
          form: "IV Solution",
          dosage: "500ml",
          frequency: "Continuous",
          duration: "24 hours",
          quantity: 3,
          quantityDispensed: 0,
          instructions: "When blood glucose <250mg/dl. Monitor electrolytes.",
          substitutable: false,
          unitPrice: 650,
          totalPrice: 1950,
          formularyId: "form-013"
        }
      ]
    },
    {
      id: "RX-2024-001240",
      rxNumber: "RX001240",
      patientName: "Grace Adebola",
      patientMrn: "MRN-001240",
      patientId: "pat-007",
      providerName: "Dr. Olumide Ogundipe",
      providerId: "prov-007",
      tenantId: "tenant-1",
      consultationId: "cons-007",
      encounterId: "enc-007",
      status: "partial",
      priority: "routine",
      prescribedAt: "2024-12-03T11:30:00Z",
      validatedAt: "2024-12-03T12:15:00Z",
      dispensedAt: "2024-12-03T14:20:00Z",
      validatedBy: "pharm-001",
      dispensedBy: "pharm-003",
      allergies: ["Latex"],
      notes: "Prenatal care - 28 weeks pregnant",
      pharmacistNotes: "Partially dispensed - folic acid out of stock. Patient to return tomorrow.",
      insurance: {
        provider: "Cornerstone Insurance",
        policyNumber: "COR-2024-445566",
        coverage: 60
      },
      billingStatus: "partial",
      totalAmount: 8900,
      items: [
        {
          id: "item-014",
          prescriptionId: "RX-2024-001240",
          drugCode: "FER325",
          drugName: "Ferrous Fumarate",
          genericName: "Iron Supplement",
          strength: "325mg",
          form: "Tablets",
          dosage: "1 tablet",
          frequency: "Once daily",
          duration: "30 days",
          quantity: 30,
          quantityDispensed: 30,
          instructions: "Take with orange juice. Avoid dairy products.",
          substitutable: true,
          unitPrice: 45,
          totalPrice: 1350,
          formularyId: "form-014"
        },
        {
          id: "item-015",
          prescriptionId: "RX-2024-001240",
          drugCode: "FOL5",
          drugName: "Folic Acid",
          genericName: "Folic Acid",
          strength: "5mg",
          form: "Tablets",
          dosage: "1 tablet",
          frequency: "Once daily",
          duration: "30 days",
          quantity: 30,
          quantityDispensed: 0,
          instructions: "Essential for fetal development.",
          substitutable: true,
          unitPrice: 90,
          totalPrice: 2700,
          formularyId: "form-005"
        },
        {
          id: "item-016",
          prescriptionId: "RX-2024-001240",
          drugCode: "VIT30",
          drugName: "Prenatal Vitamins",
          genericName: "Multivitamin",
          strength: "Complete",
          form: "Tablets",
          dosage: "1 tablet",
          frequency: "Once daily",
          duration: "30 days",
          quantity: 30,
          quantityDispensed: 30,
          instructions: "Take with food to reduce nausea.",
          substitutable: true,
          unitPrice: 185,
          totalPrice: 5550,
          formularyId: "form-016"
        }
      ]
    },
    {
      id: "RX-2024-001241",
      rxNumber: "RX001241",
      patientName: "Michael Okonkwo",
      patientMrn: "MRN-001241",
      patientId: "pat-008",
      providerName: "Dr. Salamat Abiola",
      providerId: "prov-008",
      tenantId: "tenant-1",
      consultationId: "cons-008",
      encounterId: "enc-008",
      status: "pending",
      priority: "urgent",
      prescribedAt: "2024-12-04T17:10:00Z",
      allergies: ["Sulfa drugs", "Shellfish"],
      notes: "Acute asthma exacerbation - patient in respiratory distress",
      pharmacistNotes: "",
      insurance: {
        provider: "Niger Insurance",
        policyNumber: "NIG-2024-334455",
        coverage: 70
      },
      billingStatus: "pending",
      totalAmount: 12850,
      items: [
        {
          id: "item-017",
          prescriptionId: "RX-2024-001241",
          drugCode: "SAL100",
          drugName: "Salbutamol Inhaler",
          genericName: "Albuterol",
          strength: "100mcg/puff",
          form: "MDI",
          dosage: "2 puffs",
          frequency: "QID PRN",
          duration: "30 days",
          quantity: 1,
          quantityDispensed: 0,
          instructions: "Use spacer device. Rinse mouth after use.",
          substitutable: true,
          unitPrice: 3500,
          totalPrice: 3500,
          formularyId: "form-017"
        },
        {
          id: "item-018",
          prescriptionId: "RX-2024-001241",
          drugCode: "PRE5",
          drugName: "Prednisolone",
          genericName: "Prednisolone",
          strength: "5mg",
          form: "Tablets",
          dosage: "30mg",
          frequency: "Once daily",
          duration: "7 days",
          quantity: 42,
          quantityDispensed: 0,
          instructions: "Take with food. Taper dose as directed.",
          substitutable: true,
          unitPrice: 125,
          totalPrice: 5250,
          formularyId: "form-018"
        },
        {
          id: "item-019",
          prescriptionId: "RX-2024-001241",
          drugCode: "MON10",
          drugName: "Montelukast",
          genericName: "Montelukast Sodium",
          strength: "10mg",
          form: "Tablets",
          dosage: "1 tablet",
          frequency: "Once daily evening",
          duration: "30 days",
          quantity: 30,
          quantityDispensed: 0,
          instructions: "Take in the evening. Continue long-term.",
          substitutable: true,
          unitPrice: 280,
          totalPrice: 8400,
          formularyId: "form-019"
        }
      ]
    },
    {
      id: "RX-2024-001242",
      rxNumber: "RX001242",
      patientName: "Aminat Bello",
      patientMrn: "MRN-001242",
      patientId: "pat-009",
      providerName: "Dr. Chukwuma Okafor",
      providerId: "prov-009",
      tenantId: "tenant-1",
      consultationId: "cons-009",
      encounterId: "enc-009",
      status: "dispensed",
      priority: "routine",
      prescribedAt: "2024-12-02T13:20:00Z",
      validatedAt: "2024-12-02T14:05:00Z",
      dispensedAt: "2024-12-02T15:30:00Z",
      validatedBy: "pharm-002",
      dispensedBy: "pharm-001",
      allergies: [],
      notes: "Hypertension follow-up - good compliance",
      pharmacistNotes: "Patient counseled on lifestyle modifications and medication adherence",
      insurance: {
        provider: "Mutual Benefits Assurance",
        policyNumber: "MBA-2024-667788",
        coverage: 75
      },
      billingStatus: "paid",
      totalAmount: 6750,
      items: [
        {
          id: "item-020",
          prescriptionId: "RX-2024-001242",
          drugCode: "ATN50",
          drugName: "Atenolol",
          genericName: "Atenolol",
          strength: "50mg",
          form: "Tablets",
          dosage: "1 tablet",
          frequency: "Once daily",
          duration: "30 days",
          quantity: 30,
          quantityDispensed: 30,
          instructions: "Take at the same time daily. Check pulse regularly.",
          substitutable: true,
          unitPrice: 85,
          totalPrice: 2550,
          formularyId: "form-020"
        },
        {
          id: "item-021",
          prescriptionId: "RX-2024-001242",
          drugCode: "HCT25",
          drugName: "Hydrochlorothiazide",
          genericName: "HCTZ",
          strength: "25mg",
          form: "Tablets",
          dosage: "1 tablet",
          frequency: "Once daily morning",
          duration: "30 days",
          quantity: 30,
          quantityDispensed: 30,
          instructions: "Take in morning. May increase urination.",
          substitutable: true,
          unitPrice: 140,
          totalPrice: 4200,
          formularyId: "form-021"
        }
      ]
    },
    {
      id: "RX-2024-001243",
      rxNumber: "RX001243",
      patientName: "Joseph Adamu",
      patientMrn: "MRN-001243",
      patientId: "pat-010",
      providerName: "Dr. Folake Adeyemi",
      providerId: "prov-010",
      tenantId: "tenant-1",
      consultationId: "cons-010",
      encounterId: "enc-010",
      status: "rejected",
      priority: "routine",
      prescribedAt: "2024-12-04T09:45:00Z",
      allergies: ["Penicillin", "Amoxicillin"],
      notes: "UTI treatment - patient allergic to first-line antibiotics",
      pharmacistNotes: "REJECTED: Prescribed amoxicillin despite documented penicillin allergy. Provider contacted for alternative.",
      insurance: {
        provider: "AIICO Insurance",
        policyNumber: "AII-2024-998822",
        coverage: 80
      },
      billingStatus: "pending",
      totalAmount: 8450,
      items: [
        {
          id: "item-022",
          prescriptionId: "RX-2024-001243",
          drugCode: "AMX875",
          drugName: "Amoxicillin/Clavulanate",
          genericName: "Co-Amoxiclav",
          strength: "875mg/125mg",
          form: "Tablets",
          dosage: "1 tablet",
          frequency: "Twice daily",
          duration: "7 days",
          quantity: 14,
          quantityDispensed: 0,
          instructions: "Take with food.",
          substitutable: true,
          unitPrice: 450,
          totalPrice: 6300,
          formularyId: "form-022"
        },
        {
          id: "item-023",
          prescriptionId: "RX-2024-001243",
          drugCode: "IBU400",
          drugName: "Ibuprofen",
          genericName: "Ibuprofen",
          strength: "400mg",
          form: "Tablets",
          dosage: "1 tablet",
          frequency: "TID PRN",
          duration: "5 days",
          quantity: 15,
          quantityDispensed: 0,
          instructions: "Take with food for pain relief.",
          substitutable: true,
          unitPrice: 95,
          totalPrice: 1425,
          formularyId: "form-023"
        }
      ]
    }
  ];

  const filteredPrescriptions = mockPrescriptions.filter(prescription => {
    // Search filtering
    const matchesSearch = prescription.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.rxNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.patientMrn.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.providerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         prescription.items?.some(item => 
                           item.drugName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.genericName?.toLowerCase().includes(searchTerm.toLowerCase())
                         );
    
    // Tab filtering
    const matchesTab = activeTab === "all" || 
                      prescription.status === activeTab ||
                      (activeTab === "ready" && prescription.status === "validated") ||
                      (activeTab === "completed" && prescription.status === "dispensed");
    
    // Advanced filters
    const matchesStatus = filters.status === "all" || prescription.status === filters.status;
    const matchesPriority = filters.priority === "all" || prescription.priority === filters.priority;
    const matchesProvider = filters.provider === "all" || prescription.providerId === filters.provider;
    
    // Date range filtering
    const prescriptionDate = new Date(prescription.prescribedAt);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    let matchesDate = true;
    if (filters.dateRange === "today") {
      matchesDate = prescriptionDate.toDateString() === today.toDateString();
    } else if (filters.dateRange === "yesterday") {
      matchesDate = prescriptionDate.toDateString() === yesterday.toDateString();
    } else if (filters.dateRange === "week") {
      const weekAgo = new Date(today);
      weekAgo.setDate(weekAgo.getDate() - 7);
      matchesDate = prescriptionDate >= weekAgo;
    } else if (filters.dateRange === "all") {
      matchesDate = true;
    }
    
    return matchesSearch && matchesTab && matchesStatus && matchesPriority && matchesProvider && matchesDate;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-yellow-200">
          <Clock className="h-3 w-3 mr-1" />
          Pending Review
        </Badge>;
      case 'validated':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200">
          <CheckCircle2 className="h-3 w-3 mr-1" />
          Ready to Dispense
        </Badge>;
      case 'dispensed':
        return <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
          <CheckCircle2 className="h-3 w-3 mr-1" />
          Dispensed
        </Badge>;
      case 'rejected':
        return <Badge variant="secondary" className="bg-red-100 text-red-800 border-red-200">
          <XCircle className="h-3 w-3 mr-1" />
          Rejected
        </Badge>;
      case 'queried':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800 border-orange-200">
          <MessageSquare className="h-3 w-3 mr-1" />
          Queried
        </Badge>;
      case 'partial':
        return <Badge variant="secondary" className="bg-purple-100 text-purple-800 border-purple-200">
          <Package className="h-3 w-3 mr-1" />
          Partial
        </Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'stat':
        return <Badge variant="destructive" className="bg-red-100 text-red-800 border-red-200">
          <AlertTriangle className="h-3 w-3 mr-1" />
          STAT
        </Badge>;
      case 'urgent':
        return <Badge variant="secondary" className="bg-orange-100 text-orange-800 border-orange-200">
          <AlertTriangle className="h-3 w-3 mr-1" />
          Urgent
        </Badge>;
      case 'routine':
        return <Badge variant="outline">Routine</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-NG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMedicationsSummary = (items: any[]) => {
    if (!items || items.length === 0) return "No medications";
    if (items.length === 1) {
      return items[0].drugName;
    }
    return `${items[0].drugName} + ${items.length - 1} more`;
  };

  const handleQuickAction = (prescription: Prescription, action: string) => {
    switch (action) {
      case 'assign_urgent':
        toast.success(`Marked ${prescription.rxNumber} as urgent`);
        break;
      case 'assign_pharmacist':
        toast.success(`Assigned ${prescription.rxNumber} to current pharmacist`);
        break;
      case 'send_query':
        toast.info(`Query sent to ${prescription.providerName}`);
        break;
      case 'view_patient':
        toast.info(`Opening patient profile for ${prescription.patientName}`);
        break;
      default:
        break;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const getPrescriptionCounts = () => {
    return {
      all: mockPrescriptions.length,
      pending: mockPrescriptions.filter(p => p.status === 'pending').length,
      validated: mockPrescriptions.filter(p => p.status === 'validated').length,
      dispensed: mockPrescriptions.filter(p => p.status === 'dispensed').length,
      queried: mockPrescriptions.filter(p => p.status === 'queried').length,
      rejected: mockPrescriptions.filter(p => p.status === 'rejected').length,
      partial: mockPrescriptions.filter(p => p.status === 'partial').length
    };
  };

  const counts = getPrescriptionCounts();

  return (
    <div className="space-y-6">
      {/* Header and Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Clock className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{counts.pending}</div>
              <div className="text-sm text-gray-600">Pending Review</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <CheckCircle2 className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{counts.validated}</div>
              <div className="text-sm text-gray-600">Ready to Dispense</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Pill className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">{counts.dispensed}</div>
              <div className="text-sm text-gray-600">Dispensed Today</div>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <User className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="text-2xl font-semibold text-gray-900">₦2.4M</div>
              <div className="text-sm text-gray-600">Revenue Today</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Prescription Queue Management</CardTitle>
          <CardDescription>Review, validate, and process prescription orders</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row gap-4 items-start justify-between">
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search by patient, MRN, Rx number, or medication..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Select value={filters.priority} onValueChange={(value) => setFilters({...filters, priority: value})}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="stat">STAT</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="routine">Routine</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filters.dateRange} onValueChange={(value) => setFilters({...filters, dateRange: value})}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Date Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="yesterday">Yesterday</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="all">All Time</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="h-4 w-4 mr-2" />
                {showFilters ? 'Hide' : 'Show'} Filters
              </Button>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Provider</label>
                  <Select value={filters.provider} onValueChange={(value) => setFilters({...filters, provider: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Providers" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Providers</SelectItem>
                      <SelectItem value="prov-001">Dr. Emeka Nwankwo</SelectItem>
                      <SelectItem value="prov-002">Dr. Fatima Abdullahi</SelectItem>
                      <SelectItem value="prov-003">Dr. Kemi Adeola</SelectItem>
                      <SelectItem value="prov-005">Dr. Yusuf Ahmed</SelectItem>
                      <SelectItem value="prov-006">Dr. Ngozi Eze</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Assigned Pharmacist</label>
                  <Select value={filters.assignedPharmacist} onValueChange={(value) => setFilters({...filters, assignedPharmacist: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Pharmacists" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Pharmacists</SelectItem>
                      <SelectItem value="pharm-001">Pharm. Blessing Okoro</SelectItem>
                      <SelectItem value="pharm-002">Pharm. Grace Adebayo</SelectItem>
                      <SelectItem value="pharm-003">Pharm. Kemi Adeleke</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Billing Status</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Billing Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="covered">Covered</SelectItem>
                      <SelectItem value="paid">Paid</SelectItem>
                      <SelectItem value="overdue">Overdue</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Prescriptions Table */}
      <Card>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-gray-100">
            <TabsTrigger value="all">All ({counts.all})</TabsTrigger>
            <TabsTrigger value="pending">Pending ({counts.pending})</TabsTrigger>
            <TabsTrigger value="validated">Ready ({counts.validated})</TabsTrigger>
            <TabsTrigger value="queried">Queried ({counts.queried})</TabsTrigger>
            <TabsTrigger value="dispensed">Dispensed ({counts.dispensed})</TabsTrigger>
            <TabsTrigger value="partial">Partial ({counts.partial})</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            <div className="border rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rx Details</TableHead>
                    <TableHead>Patient Info</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Medications</TableHead>
                    <TableHead>Billing</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Timing</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPrescriptions.map((prescription) => (
                    <TableRow key={prescription.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div>
                          <div className="font-medium">{prescription.rxNumber}</div>
                          <div className="text-xs text-gray-500">{prescription.id}</div>
                          {prescription.encounterId && (
                            <div className="text-xs text-blue-600">
                              Encounter: {prescription.encounterId}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{prescription.patientName}</div>
                          <div className="text-sm text-gray-500">{prescription.patientMrn}</div>
                          {prescription.allergies && prescription.allergies.length > 0 && (
                            <div className="flex items-center gap-1 text-xs text-red-600 mt-1">
                              <AlertTriangle className="h-3 w-3" />
                              Allergies: {prescription.allergies.join(", ")}
                            </div>
                          )}
                          {prescription.insurance && (
                            <div className="text-xs text-green-600 mt-1">
                              <CreditCard className="h-3 w-3 inline mr-1" />
                              {prescription.insurance.provider} ({prescription.insurance.coverage}%)
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-blue-500" />
                          <span className="text-sm">{prescription.providerName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{getMedicationsSummary(prescription.items || [])}</div>
                          <div className="text-sm text-gray-500">
                            {prescription.items?.length || 0} item{(prescription.items?.length || 0) !== 1 ? 's' : ''}
                          </div>
                          {prescription.items && prescription.items.length > 0 && (
                            <div className="text-xs text-gray-500 mt-1">
                              Total: {formatCurrency(prescription.totalAmount)}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <Badge 
                            variant={prescription.billingStatus === 'covered' ? 'default' : 
                                   prescription.billingStatus === 'paid' ? 'outline' : 'secondary'}
                          >
                            {prescription.billingStatus}
                          </Badge>
                          {prescription.insurance && (
                            <div className="text-xs text-gray-500 mt-1">
                              Coverage: {prescription.insurance.coverage}%
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(prescription.status)}</TableCell>
                      <TableCell>{getPriorityBadge(prescription.priority)}</TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <div className="text-gray-600">
                            {formatDate(prescription.prescribedAt)}
                          </div>
                          {prescription.validatedAt && (
                            <div className="text-xs text-green-600">
                              Validated: {new Date(prescription.validatedAt).toLocaleTimeString('en-NG')}
                            </div>
                          )}
                          {prescription.dispensedAt && (
                            <div className="text-xs text-blue-600">
                              Dispensed: {new Date(prescription.dispensedAt).toLocaleTimeString('en-NG')}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-1 justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedPrescription(prescription)}
                            title="View Details"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onPrescriptionSelect(prescription)}
                            className="flex items-center space-x-1"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Process</span>
                          </Button>
                          {prescription.status === 'pending' && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleQuickAction(prescription, 'send_query')}
                              title="Send Query to Provider"
                            >
                              <MessageSquare className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {filteredPrescriptions.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={9} className="text-center py-8">
                        <div className="flex flex-col items-center gap-2">
                          <Package className="h-8 w-8 text-gray-400" />
                          <p className="text-gray-500">No prescriptions found</p>
                          <p className="text-sm text-gray-400">Try adjusting your search or filters</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </Card>

      {/* Prescription Detail Modal */}
      <Dialog open={!!selectedPrescription} onOpenChange={() => setSelectedPrescription(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Pill className="h-5 w-5 text-primary" />
              Prescription Details - {selectedPrescription?.rxNumber}
            </DialogTitle>
            <DialogDescription>
              Complete prescription information and medication details
            </DialogDescription>
          </DialogHeader>
          
          {selectedPrescription && (
            <div className="space-y-6">
              {/* Patient and Provider Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-4">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Patient Information
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Name:</strong> {selectedPrescription.patientName}</div>
                    <div><strong>MRN:</strong> {selectedPrescription.patientMrn}</div>
                    <div><strong>Patient ID:</strong> {selectedPrescription.patientId}</div>
                    {selectedPrescription.allergies && selectedPrescription.allergies.length > 0 && (
                      <div className="flex items-start gap-2">
                        <strong className="text-red-600">Allergies:</strong>
                        <div className="flex flex-wrap gap-1">
                          {selectedPrescription.allergies.map((allergy, index) => (
                            <Badge key={index} variant="destructive" className="text-xs">
                              <AlertTriangle className="h-3 w-3 mr-1" />
                              {allergy}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                    {selectedPrescription.insurance && (
                      <div>
                        <strong>Insurance:</strong> {selectedPrescription.insurance.provider} 
                        <br />
                        <span className="text-xs text-gray-500">
                          Policy: {selectedPrescription.insurance.policyNumber} | 
                          Coverage: {selectedPrescription.insurance.coverage}%
                        </span>
                      </div>
                    )}
                  </div>
                </Card>

                <Card className="p-4">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <UserCheck className="h-4 w-4" />
                    Provider Information
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div><strong>Provider:</strong> {selectedPrescription.providerName}</div>
                    <div><strong>Provider ID:</strong> {selectedPrescription.providerId}</div>
                    {selectedPrescription.consultationId && (
                      <div><strong>Consultation:</strong> {selectedPrescription.consultationId}</div>
                    )}
                    {selectedPrescription.encounterId && (
                      <div><strong>Encounter:</strong> {selectedPrescription.encounterId}</div>
                    )}
                    <div><strong>Prescribed:</strong> {formatDate(selectedPrescription.prescribedAt)}</div>
                    {selectedPrescription.validatedAt && (
                      <div><strong>Validated:</strong> {formatDate(selectedPrescription.validatedAt)}</div>
                    )}
                    {selectedPrescription.dispensedAt && (
                      <div><strong>Dispensed:</strong> {formatDate(selectedPrescription.dispensedAt)}</div>
                    )}
                  </div>
                </Card>
              </div>

              {/* Status and Priority */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <strong>Status:</strong>
                  {getStatusBadge(selectedPrescription.status)}
                </div>
                <div className="flex items-center gap-2">
                  <strong>Priority:</strong>
                  {getPriorityBadge(selectedPrescription.priority)}
                </div>
                <div className="flex items-center gap-2">
                  <strong>Billing:</strong>
                  <Badge variant={selectedPrescription.billingStatus === 'paid' ? 'default' : 'secondary'}>
                    {selectedPrescription.billingStatus}
                  </Badge>
                </div>
              </div>

              {/* Notes */}
              {(selectedPrescription.notes || selectedPrescription.pharmacistNotes) && (
                <Card className="p-4">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Clinical Notes
                  </h3>
                  {selectedPrescription.notes && (
                    <div className="mb-3">
                      <strong className="text-blue-600">Provider Notes:</strong>
                      <p className="text-sm mt-1 p-2 bg-blue-50 rounded">{selectedPrescription.notes}</p>
                    </div>
                  )}
                  {selectedPrescription.pharmacistNotes && (
                    <div>
                      <strong className="text-green-600">Pharmacist Notes:</strong>
                      <p className="text-sm mt-1 p-2 bg-green-50 rounded">{selectedPrescription.pharmacistNotes}</p>
                    </div>
                  )}
                </Card>
              )}

              {/* Medications */}
              <Card className="p-4">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Package className="h-4 w-4" />
                  Prescribed Medications
                </h3>
                <div className="space-y-4">
                  {selectedPrescription.items?.map((item, index) => (
                    <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="font-medium text-lg">{item.drugName}</h4>
                          <p className="text-sm text-gray-600">{item.genericName} • {item.strength} {item.form}</p>
                          <p className="text-xs text-gray-500">Drug Code: {item.drugCode}</p>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-lg">{formatCurrency(item.totalPrice)}</div>
                          <div className="text-xs text-gray-500">{formatCurrency(item.unitPrice)}/unit</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <strong>Dosage:</strong>
                          <div>{item.dosage}</div>
                        </div>
                        <div>
                          <strong>Frequency:</strong>
                          <div>{item.frequency}</div>
                        </div>
                        <div>
                          <strong>Duration:</strong>
                          <div>{item.duration}</div>
                        </div>
                        <div>
                          <strong>Quantity:</strong>
                          <div>{item.quantity} {item.form.toLowerCase()}</div>
                        </div>
                      </div>
                      
                      {item.quantityDispensed > 0 && (
                        <div className="mt-2 text-sm">
                          <strong>Dispensed:</strong> {item.quantityDispensed} {item.form.toLowerCase()}
                        </div>
                      )}
                      
                      <div className="mt-3 p-2 bg-yellow-50 rounded border border-yellow-200">
                        <strong className="text-yellow-800 text-sm">Instructions:</strong>
                        <p className="text-sm text-yellow-700 mt-1">{item.instructions}</p>
                      </div>
                      
                      <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                        <span>Substitutable: {item.substitutable ? 'Yes' : 'No'}</span>
                        {item.formularyId && <span>Formulary: {item.formularyId}</span>}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">Total Prescription Value:</span>
                    <span className="text-xl font-bold text-green-600">
                      {formatCurrency(selectedPrescription.totalAmount)}
                    </span>
                  </div>
                  {selectedPrescription.insurance && (
                    <div className="flex justify-between items-center text-sm text-gray-600 mt-1">
                      <span>Patient Responsibility ({100 - selectedPrescription.insurance.coverage}%):</span>
                      <span>{formatCurrency(selectedPrescription.totalAmount * (100 - selectedPrescription.insurance.coverage) / 100)}</span>
                    </div>
                  )}
                </div>
              </Card>

              {/* Action Buttons */}
              <div className="flex justify-between items-center pt-4 border-t">
                <Button variant="outline" onClick={() => setSelectedPrescription(null)}>
                  Close
                </Button>
                <div className="flex gap-2">
                  {selectedPrescription.status === 'pending' && (
                    <Button 
                      variant="destructive" 
                      onClick={() => {
                        handleQuickAction(selectedPrescription, 'send_query');
                        setSelectedPrescription(null);
                      }}
                    >
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Send Query
                    </Button>
                  )}
                  {(selectedPrescription.status === 'validated' || selectedPrescription.status === 'pending') && (
                    <Button 
                      onClick={() => {
                        onPrescriptionSelect(selectedPrescription);
                        setSelectedPrescription(null);
                      }}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Process Prescription
                    </Button>
                  )}
                  <Button variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Print Details
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}