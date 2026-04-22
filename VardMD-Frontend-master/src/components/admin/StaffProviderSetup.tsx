import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { 
  Users, 
  UserPlus, 
  Stethoscope, 
  UserCheck, 
  Mail, 
  Phone, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff,
  Shield,
  Clock,
  Search,
  Filter,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  AlertCircle
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function StaffProviderSetup() {
  const [isLoading, setIsLoading] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  
  // Mock staff data
  const [staffList, setStaffList] = useState([
    {
      id: 1,
      name: "Dr. Adebayo Ogundimu",
      email: "adebayo.ogundimu@lagomed.ng",
      phone: "+234 803 123 4567",
      role: "Doctor",
      specialty: "Cardiology",
      license: "MDCN/2018/12345",
      status: "active",
      lastLogin: "2025-08-29 14:30:00",
      dateAdded: "2025-01-15",
      inviteStatus: "accepted"
    },
    {
      id: 2,
      name: "Nurse Nkechi Okafor",
      email: "nkechi.okafor@lagomed.ng",
      phone: "+234 805 234 5678",
      role: "Nurse",
      specialty: "General Nursing",
      license: "NMCN/2020/67890",
      status: "active",
      lastLogin: "2025-08-29 09:15:00",
      dateAdded: "2025-02-01",
      inviteStatus: "accepted"
    },
    {
      id: 3,
      name: "Pharmacist Fatima Hassan",
      email: "fatima.hassan@lagomed.ng",
      phone: "+234 807 345 6789",
      role: "Pharmacist",
      specialty: "Clinical Pharmacy",
      license: "PCN/2019/11111",
      status: "active",
      lastLogin: "2025-08-28 16:45:00",
      dateAdded: "2025-08-25",
      inviteStatus: "accepted"
    },
    {
      id: 4,
      name: "Lab Tech Ibrahim Musa",
      email: "ibrahim.musa@lagomed.ng",  
      phone: "+234 809 456 7890",
      role: "Lab Technician",
      specialty: "Medical Laboratory",
      license: "MLSCN/2021/22222",
      status: "pending",
      lastLogin: null,
      dateAdded: "2025-08-29",
      inviteStatus: "pending"
    },
    {
      id: 5,
      name: "Receptionist Chioma Okoro",
      email: "chioma.okoro@lagomed.ng",
      phone: "+234 811 567 8901",
      role: "Receptionist",
      specialty: null,
      license: null,
      status: "inactive",
      lastLogin: "2025-08-20 10:30:00",
      dateAdded: "2025-03-10",
      inviteStatus: "accepted"
    }
  ]);

  const [newStaff, setNewStaff] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    specialty: "",
    license: ""
  });

  const roles = [
    { value: "Doctor", label: "Doctor", requiresLicense: true },
    { value: "Nurse", label: "Nurse", requiresLicense: true },
    { value: "Pharmacist", label: "Pharmacist", requiresLicense: true },
    { value: "Lab Technician", label: "Lab Technician", requiresLicense: true },
    { value: "Radiographer", label: "Radiographer", requiresLicense: true },
    { value: "Receptionist", label: "Receptionist", requiresLicense: false },
    { value: "Admin Assistant", label: "Admin Assistant", requiresLicense: false },
    { value: "Finance Officer", label: "Finance Officer", requiresLicense: false }
  ];

  const specialties = {
    "Doctor": ["General Practice", "Cardiology", "Neurology", "Pediatrics", "Orthopedics", "Dermatology"],
    "Nurse": ["General Nursing", "Critical Care", "Pediatric Nursing", "Surgical Nursing"],
    "Pharmacist": ["Clinical Pharmacy", "Hospital Pharmacy", "Community Pharmacy"],
    "Lab Technician": ["Medical Laboratory", "Histopathology", "Microbiology", "Biochemistry"],
    "Radiographer": ["Diagnostic Radiography", "Therapeutic Radiography"]
  };

  const filteredStaff = staffList.filter(staff => {
    const matchesSearch = staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         staff.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "all" || staff.role === filterRole;
    const matchesStatus = filterStatus === "all" || staff.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleAddStaff = async () => {
    if (!newStaff.name || !newStaff.email || !newStaff.role) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const staffMember = {
      id: staffList.length + 1,
      ...newStaff,
      status: "pending",
      lastLogin: null,
      dateAdded: new Date().toISOString().split('T')[0],
      inviteStatus: "pending"
    };

    setStaffList([...staffList, staffMember]);
    setNewStaff({ name: "", email: "", phone: "", role: "", specialty: "", license: "" });
    setShowAddModal(false);
    setIsLoading(false);
    
    toast.success(`Invitation sent to ${newStaff.name}`);
  };

  const handleToggleStatus = (id: number) => {
    setStaffList(staffList.map(staff => 
      staff.id === id 
        ? { ...staff, status: staff.status === 'active' ? 'inactive' : 'active' }
        : staff
    ));
    toast.success("Staff status updated");
  };

  const handleResendInvite = (id: number) => {
    toast.success("Invitation resent successfully");
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'inactive':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      active: 'default',
      inactive: 'destructive',
      pending: 'secondary'
    };
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Staff & Provider Setup</h1>
        <p className="text-gray-600">Manage your organization's staff members and healthcare providers</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Users className="h-8 w-8 text-blue-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Staff</p>
                <p className="text-2xl font-bold">{staffList.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Stethoscope className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Providers</p>
                <p className="text-2xl font-bold">
                  {staffList.filter(s => ['Doctor', 'Nurse', 'Pharmacist'].includes(s.role)).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <UserCheck className="h-8 w-8 text-green-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active</p>
                <p className="text-2xl font-bold">
                  {staffList.filter(s => s.status === 'active').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-yellow-500" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold">
                  {staffList.filter(s => s.status === 'pending').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions and Filters */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search staff..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
          <Select value={filterRole} onValueChange={setFilterRole}>
            <SelectTrigger className="w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              {roles.map(role => (
                <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Dialog open={showAddModal} onOpenChange={setShowAddModal}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <UserPlus className="h-4 w-4" />
              Add Staff Member
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Staff Member</DialogTitle>
              <DialogDescription>
                Invite a new team member to join your organization
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="staff-name">Full Name *</Label>
                <Input
                  id="staff-name"
                  value={newStaff.name}
                  onChange={(e) => setNewStaff({...newStaff, name: e.target.value})}
                  placeholder="Enter full name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staff-email">Email Address *</Label>
                <Input
                  id="staff-email"
                  type="email"
                  value={newStaff.email}
                  onChange={(e) => setNewStaff({...newStaff, email: e.target.value})}
                  placeholder="email@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staff-phone">Phone Number</Label>
                <Input
                  id="staff-phone"
                  value={newStaff.phone}
                  onChange={(e) => setNewStaff({...newStaff, phone: e.target.value})}
                  placeholder="+234 xxx xxx xxxx"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="staff-role">Role *</Label>
                <Select value={newStaff.role} onValueChange={(value) => setNewStaff({...newStaff, role: value, specialty: ""})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map(role => (
                      <SelectItem key={role.value} value={role.value}>{role.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {newStaff.role && specialties[newStaff.role as keyof typeof specialties] && (
                <div className="space-y-2">
                  <Label htmlFor="staff-specialty">Specialty</Label>
                  <Select value={newStaff.specialty} onValueChange={(value) => setNewStaff({...newStaff, specialty: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select specialty" />
                    </SelectTrigger>
                    <SelectContent>
                      {specialties[newStaff.role as keyof typeof specialties].map(specialty => (
                        <SelectItem key={specialty} value={specialty}>{specialty}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              {newStaff.role && roles.find(r => r.value === newStaff.role)?.requiresLicense && (
                <div className="space-y-2">
                  <Label htmlFor="staff-license">License/Registration Number</Label>
                  <Input
                    id="staff-license"
                    value={newStaff.license}
                    onChange={(e) => setNewStaff({...newStaff, license: e.target.value})}
                    placeholder="e.g., MDCN/2020/12345"
                  />
                </div>
              )}
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddStaff} disabled={isLoading}>
                  {isLoading ? "Sending..." : "Send Invitation"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Staff Table */}
      <Card>
        <CardHeader>
          <CardTitle>Staff Directory</CardTitle>
          <CardDescription>Manage all staff members and their access</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Staff Member</TableHead>
                <TableHead>Role & Specialty</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStaff.map((staff) => (
                <TableRow key={staff.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        staff.status === 'active' ? 'bg-green-100' : 'bg-gray-100'
                      }`}>
                        {getStatusIcon(staff.status)}
                      </div>
                      <div>
                        <p className="font-medium">{staff.name}</p>
                        {staff.license && (
                          <p className="text-xs text-gray-500">{staff.license}</p>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{staff.role}</p>
                      {staff.specialty && (
                        <p className="text-sm text-gray-600">{staff.specialty}</p>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="flex items-center gap-1 text-sm">
                        <Mail className="h-3 w-3" />
                        {staff.email}
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Phone className="h-3 w-3" />
                        {staff.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(staff.status)}
                    {staff.inviteStatus === 'pending' && (
                      <p className="text-xs text-yellow-600 mt-1">Invite pending</p>
                    )}
                  </TableCell>
                  <TableCell>
                    {staff.lastLogin ? (
                      <p className="text-sm">
                        {new Date(staff.lastLogin).toLocaleDateString('en-NG')}
                      </p>
                    ) : (
                      <p className="text-sm text-gray-500">Never</p>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleStatus(staff.id)}
                      >
                        {staff.status === 'active' ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                      {staff.inviteStatus === 'pending' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleResendInvite(staff.id)}
                        >
                          <Mail className="h-4 w-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          {filteredStaff.length === 0 && (
            <div className="text-center py-8">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No staff members found matching your criteria</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}