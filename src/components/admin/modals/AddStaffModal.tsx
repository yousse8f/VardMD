import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Badge } from "../../ui/badge";
import { toast } from "sonner@2.0.3";
import { UserPlus, Upload, FileText, CheckCircle } from "lucide-react";

interface AddStaffModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  portalType: 'provider' | 'lab' | 'pharmacy' | 'emr';
  onStaffAdded?: (staff: any) => void;
}

const portalConfigs = {
  provider: {
    title: "Add New Provider",
    roles: [
      "Doctor - General Practitioner",
      "Doctor - Specialist", 
      "Nurse - Registered Nurse",
      "Nurse - Nurse Practitioner",
      "Caregiver - Home Health Aide",
      "Caregiver - Physical Therapist",
      "Caregiver - Massage Therapist",
      "Caregiver - Acupuncturist"
    ],
    specializations: [
      "Family Medicine", "Internal Medicine", "Pediatrics", "Obstetrics & Gynecology",
      "Cardiology", "Dermatology", "Neurology", "Psychiatry", "Orthopedics", 
      "Radiology", "Anesthesiology", "Emergency Medicine", "Physical Therapy",
      "Mental Health", "Home Care", "Alternative Medicine"
    ]
  },
  lab: {
    title: "Add Lab Staff",
    roles: [
      "Medical Laboratory Technologist",
      "Laboratory Technician", 
      "Radiologist",
      "Radiology Technician",
      "Phlebotomist",
      "Lab Manager",
      "Quality Control Specialist"
    ],
    specializations: [
      "Clinical Chemistry", "Hematology", "Microbiology", "Immunology",
      "Molecular Biology", "Histopathology", "Cytology", "Blood Banking",
      "Diagnostic Imaging", "Interventional Radiology", "Nuclear Medicine",
      "Ultrasound", "CT/MRI Imaging", "Mammography"
    ]
  },
  pharmacy: {
    title: "Add Pharmacy Staff",
    roles: [
      "Chief Pharmacist",
      "Clinical Pharmacist",
      "Staff Pharmacist",
      "Pharmacy Technician",
      "Pharmacy Assistant",
      "Pharmacy Manager",
      "Medication Therapy Management Specialist"
    ],
    specializations: [
      "Clinical Pharmacy", "Hospital Pharmacy", "Community Pharmacy",
      "Compounding Pharmacy", "Oncology Pharmacy", "Pediatric Pharmacy",
      "Geriatric Pharmacy", "Psychiatric Pharmacy", "Critical Care Pharmacy",
      "Medication Therapy Management", "Drug Information", "Pharmacovigilance"
    ]
  },
  emr: {
    title: "Add Hospital Staff",
    roles: [
      "Chief Medical Officer",
      "Chief Nursing Officer", 
      "Ward Physician",
      "Attending Physician",
      "Resident Physician",
      "Ward Nurse",
      "Charge Nurse",
      "Unit Secretary",
      "Case Manager",
      "Discharge Planner"
    ],
    specializations: [
      "Internal Medicine", "Surgery", "Critical Care", "Emergency Medicine",
      "Nursing Administration", "Medical-Surgical Nursing", "ICU Nursing",
      "Pediatric Nursing", "Psychiatric Nursing", "Case Management",
      "Quality Assurance", "Infection Control", "Patient Safety"
    ]
  }
};

export function AddStaffModal({ open, onOpenChange, portalType, onStaffAdded }: AddStaffModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    specialization: "",
    licenseNumber: "",
    yearsExperience: "",
    department: "",
    shift: "",
    employmentType: "",
    salary: "",
    startDate: "",
    qualifications: "",
    notes: ""
  });

  const [documents, setDocuments] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const config = portalConfigs[portalType];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleDocumentUpload = (docType: string) => {
    // Simulate document upload
    setTimeout(() => {
      setDocuments(prev => [...prev, docType]);
      toast.success(`${docType} uploaded successfully`);
    }, 1000);
  };

  const handleSubmit = async () => {
    if (!formData.fullName || !formData.email || !formData.role) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const newStaff = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.fullName,
        email: formData.email,
        role: formData.role,
        specialization: formData.specialization,
        license: formData.licenseNumber,
        status: 'pending',
        department: formData.department,
        shift: formData.shift || 'Day',
        joinedDate: formData.startDate || new Date().toISOString().split('T')[0],
        yearsExperience: parseInt(formData.yearsExperience) || 0,
        documents: documents.length
      };

      onStaffAdded?.(newStaff);
      toast.success(`${formData.fullName} has been added successfully! Pending approval.`);
      
      // Reset form
      setFormData({
        fullName: "", email: "", phone: "", role: "", specialization: "",
        licenseNumber: "", yearsExperience: "", department: "", shift: "",
        employmentType: "", salary: "", startDate: "", qualifications: "", notes: ""
      });
      setDocuments([]);
      setIsLoading(false);
      onOpenChange(false);
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5" />
            {config.title}
          </DialogTitle>
          <DialogDescription>
            Add a new staff member to your {portalType === 'emr' ? 'hospital' : portalType} team. All fields marked with * are required.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Personal Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  placeholder="Enter full name"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  placeholder="+234 XXX XXX XXXX"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="startDate">Start Date</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Professional Information */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Professional Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="role">Role *</Label>
                <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {config.roles.map((role) => (
                      <SelectItem key={role} value={role}>{role}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="specialization">Specialization</Label>
                <Select value={formData.specialization} onValueChange={(value) => handleInputChange('specialization', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select specialization" />
                  </SelectTrigger>
                  <SelectContent>
                    {config.specializations.map((spec) => (
                      <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="licenseNumber">License Number</Label>
                <Input
                  id="licenseNumber"
                  placeholder="Professional license number"
                  value={formData.licenseNumber}
                  onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="yearsExperience">Years of Experience</Label>
                <Input
                  id="yearsExperience"
                  type="number"
                  placeholder="0"
                  value={formData.yearsExperience}
                  onChange={(e) => handleInputChange('yearsExperience', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Employment Details */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Employment Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="department">Department</Label>
                <Input
                  id="department"
                  placeholder="Department or unit"
                  value={formData.department}
                  onChange={(e) => handleInputChange('department', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="shift">Preferred Shift</Label>
                <Select value={formData.shift} onValueChange={(value) => handleInputChange('shift', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select shift" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Day">Day Shift (8 AM - 6 PM)</SelectItem>
                    <SelectItem value="Evening">Evening Shift (2 PM - 10 PM)</SelectItem>
                    <SelectItem value="Night">Night Shift (10 PM - 8 AM)</SelectItem>
                    <SelectItem value="Rotating">Rotating Shifts</SelectItem>
                    <SelectItem value="On-Call">On-Call Basis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="employmentType">Employment Type</Label>
                <Select value={formData.employmentType} onValueChange={(value) => handleInputChange('employmentType', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Full-time">Full-time</SelectItem>
                    <SelectItem value="Part-time">Part-time</SelectItem>
                    <SelectItem value="Contract">Contract</SelectItem>
                    <SelectItem value="Temporary">Temporary</SelectItem>
                    <SelectItem value="Consultant">Consultant</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="salary">Monthly Salary (₦)</Label>
                <Input
                  id="salary"
                  placeholder="Monthly salary amount"
                  value={formData.salary}
                  onChange={(e) => handleInputChange('salary', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Document Upload */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Required Documents</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {[
                'CV/Resume', 'Professional License', 'Educational Certificates',
                'References', 'Medical Clearance', 'ID Copy'
              ].map((docType) => (
                <div key={docType} className="relative">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="w-full h-auto py-3 px-2 text-xs"
                    onClick={() => handleDocumentUpload(docType)}
                    disabled={documents.includes(docType)}
                  >
                    {documents.includes(docType) ? (
                      <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                    ) : (
                      <Upload className="h-3 w-3 mr-1" />
                    )}
                    {docType}
                  </Button>
                </div>
              ))}
            </div>
            
            {documents.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {documents.map((doc) => (
                  <Badge key={doc} variant="secondary" className="text-xs">
                    <FileText className="h-3 w-3 mr-1" />
                    {doc}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Additional Information */}
          <div className="space-y-4">
            <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Additional Information</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="qualifications">Additional Qualifications</Label>
                <Textarea
                  id="qualifications"
                  placeholder="List any additional certifications, training, or qualifications..."
                  value={formData.qualifications}
                  onChange={(e) => handleInputChange('qualifications', e.target.value)}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Any additional notes or comments..."
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  rows={2}
                />
              </div>
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isLoading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? "Adding Staff..." : "Add Staff Member"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}