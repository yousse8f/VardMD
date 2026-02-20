import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Switch } from "../ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { 
  ArrowLeft, 
  Bed, 
  Building, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  Users, 
  MapPin,
  Activity,
  AlertTriangle,
  CheckCircle,
  Settings,
  Grid3X3
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface WardBedManagementProps {
  onBack: () => void;
}

export function WardBedManagement({ onBack }: WardBedManagementProps) {
  const [activeTab, setActiveTab] = useState("wards");
  const [hasChanges, setHasChanges] = useState(false);
  const [showWardModal, setShowWardModal] = useState(false);
  const [showBedModal, setShowBedModal] = useState(false);
  const [editingWard, setEditingWard] = useState<any>(null);
  const [editingBed, setEditingBed] = useState<any>(null);

  // Mock wards data
  const [wards, setWards] = useState([
    {
      id: "WARD001",
      name: "General Medicine Ward",
      code: "GMW",
      department: "Internal Medicine",
      floor: "2nd Floor",
      capacity: 24,
      occupied: 18,
      nursesStation: "NS-002",
      headNurse: "Nurse Adaora Okafor",
      isActive: true,
      specialization: "General"
    },
    {
      id: "WARD002", 
      name: "Intensive Care Unit",
      code: "ICU",
      department: "Critical Care",
      floor: "3rd Floor",
      capacity: 12,
      occupied: 8,
      nursesStation: "NS-003",
      headNurse: "Nurse Fatima Abdullahi",
      isActive: true,
      specialization: "Critical Care"
    },
    {
      id: "WARD003",
      name: "Pediatric Ward",
      code: "PED",
      department: "Pediatrics",
      floor: "1st Floor", 
      capacity: 16,
      occupied: 12,
      nursesStation: "NS-001",
      headNurse: "Nurse Chioma Eze",
      isActive: true,
      specialization: "Pediatric"
    },
    {
      id: "WARD004",
      name: "Maternity Ward",
      code: "MAT",
      department: "Obstetrics & Gynecology",
      floor: "2nd Floor",
      capacity: 20,
      occupied: 15,
      nursesStation: "NS-004",
      headNurse: "Nurse Blessing Okonkwo",
      isActive: true,
      specialization: "Maternity"
    },
    {
      id: "WARD005",
      name: "Surgical Ward",
      code: "SUR",
      department: "Surgery",
      floor: "4th Floor",
      capacity: 18,
      occupied: 11,
      nursesStation: "NS-005",
      headNurse: "Nurse Mohammed Usman",
      isActive: false,
      specialization: "Surgical"
    }
  ]);

  // Mock beds data
  const [beds, setBeds] = useState([
    {
      id: "BED001",
      wardId: "WARD001",
      wardName: "General Medicine Ward",
      number: "GMW-01",
      type: "Standard",
      status: "Occupied",
      patientName: "Mr. Emeka Okafor",
      patientId: "PAT001",
      admissionDate: "2024-01-10",
      isActive: true,
      hasMonitoring: false
    },
    {
      id: "BED002",
      wardId: "WARD001", 
      wardName: "General Medicine Ward",
      number: "GMW-02",
      type: "Standard",
      status: "Available",
      patientName: "",
      patientId: "",
      admissionDate: "",
      isActive: true,
      hasMonitoring: false
    },
    {
      id: "BED003",
      wardId: "WARD002",
      wardName: "Intensive Care Unit",
      number: "ICU-01",
      type: "ICU",
      status: "Occupied",
      patientName: "Mrs. Aisha Bello",
      patientId: "PAT002",
      admissionDate: "2024-01-12",
      isActive: true,
      hasMonitoring: true
    },
    {
      id: "BED004",
      wardId: "WARD002",
      wardName: "Intensive Care Unit", 
      number: "ICU-02",
      type: "ICU",
      status: "Maintenance",
      patientName: "",
      patientId: "",
      admissionDate: "",
      isActive: true,
      hasMonitoring: true
    },
    {
      id: "BED005",
      wardId: "WARD003",
      wardName: "Pediatric Ward",
      number: "PED-01",
      type: "Pediatric",
      status: "Occupied",
      patientName: "Little Sarah Adebayo",
      patientId: "PAT003",
      admissionDate: "2024-01-11",
      isActive: true,
      hasMonitoring: false
    }
  ]);

  const getOccupancyColor = (occupancy: number) => {
    if (occupancy >= 90) return "text-red-600 bg-red-50";
    if (occupancy >= 75) return "text-orange-600 bg-orange-50";
    return "text-green-600 bg-green-50";
  };

  const getBedStatusColor = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-green-50 text-green-700";
      case "Occupied": 
        return "bg-blue-50 text-blue-700";
      case "Maintenance":
        return "bg-yellow-50 text-yellow-700";
      case "Reserved":
        return "bg-purple-50 text-purple-700";
      default:
        return "bg-gray-50 text-gray-700";
    }
  };

  const handleSaveWard = () => {
    toast.success("Ward configuration saved successfully");
    setShowWardModal(false);
    setEditingWard(null);
    setHasChanges(true);
  };

  const handleSaveBed = () => {
    toast.success("Bed configuration saved successfully");
    setShowBedModal(false);
    setEditingBed(null);
    setHasChanges(true);
  };

  const handleDeleteWard = (wardId: string) => {
    setWards(wards.filter(w => w.id !== wardId));
    toast.success("Ward removed successfully");
    setHasChanges(true);
  };

  const handleDeleteBed = (bedId: string) => {
    setBeds(beds.filter(b => b.id !== bedId));
    toast.success("Bed removed successfully");
    setHasChanges(true);
  };

  const handleSaveAll = () => {
    toast.success("All ward and bed settings saved successfully");
    setHasChanges(false);
  };

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <div className="h-6 w-px bg-gray-300" />
              <div>
                <h3 className="font-medium">Ward & Bed Management</h3>
                <p className="text-sm text-gray-500">Configure wards, beds, and allocation rules for Lagos Medical Centre</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {hasChanges && (
                <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                  Unsaved Changes
                </Badge>
              )}
              <Button onClick={handleSaveAll} disabled={!hasChanges} className="flex items-center gap-2">
                <Save className="h-4 w-4" />
                Save All Changes
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Building className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{wards.filter(w => w.isActive).length}</div>
                <div className="text-sm text-gray-500">Active Wards</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Bed className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{beds.filter(b => b.isActive).length}</div>
                <div className="text-sm text-gray-500">Total Beds</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <Users className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{beds.filter(b => b.status === "Occupied").length}</div>
                <div className="text-sm text-gray-500">Occupied Beds</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Activity className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {Math.round((beds.filter(b => b.status === "Occupied").length / beds.filter(b => b.isActive).length) * 100)}%
                </div>
                <div className="text-sm text-gray-500">Occupancy Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Ward & Bed Management Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="wards" className="flex items-center gap-2">
            <Building className="h-4 w-4" />
            Wards
          </TabsTrigger>
          <TabsTrigger value="beds" className="flex items-center gap-2">
            <Bed className="h-4 w-4" />
            Beds
          </TabsTrigger>
          <TabsTrigger value="allocation" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Allocation Rules
          </TabsTrigger>
        </TabsList>

        {/* Wards Tab */}
        <TabsContent value="wards" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Ward Configuration</CardTitle>
                  <CardDescription>
                    Manage hospital wards, departments, and nursing stations
                  </CardDescription>
                </div>
                <Button onClick={() => setShowWardModal(true)} className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Ward
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ward</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Capacity</TableHead>
                    <TableHead>Occupancy</TableHead>
                    <TableHead>Head Nurse</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {wards.map((ward) => {
                    const occupancyRate = Math.round((ward.occupied / ward.capacity) * 100);
                    return (
                      <TableRow key={ward.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{ward.name}</div>
                            <div className="text-sm text-gray-500">{ward.code}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{ward.department}</Badge>
                        </TableCell>
                        <TableCell className="text-sm">{ward.floor}</TableCell>
                        <TableCell>{ward.capacity} beds</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className={`px-2 py-1 rounded text-sm ${getOccupancyColor(occupancyRate)}`}>
                              {ward.occupied}/{ward.capacity}
                            </div>
                            <div className="text-sm text-gray-500">({occupancyRate}%)</div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{ward.headNurse}</TableCell>
                        <TableCell>
                          {ward.isActive ? (
                            <Badge variant="default" className="bg-green-50 text-green-700">Active</Badge>
                          ) : (
                            <Badge variant="secondary">Inactive</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => {
                                setEditingWard(ward);
                                setShowWardModal(true);
                              }}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleDeleteWard(ward.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Beds Tab */}
        <TabsContent value="beds" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>Bed Management</CardTitle>
                  <CardDescription>
                    Manage individual beds, assignments, and maintenance status
                  </CardDescription>
                </div>
                <Button onClick={() => setShowBedModal(true)} className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add Bed
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bed Number</TableHead>
                    <TableHead>Ward</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Admission Date</TableHead>
                    <TableHead>Monitoring</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {beds.map((bed) => (
                    <TableRow key={bed.id}>
                      <TableCell>
                        <div className="font-medium">{bed.number}</div>
                      </TableCell>
                      <TableCell className="text-sm">{bed.wardName}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{bed.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getBedStatusColor(bed.status)}>
                          {bed.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {bed.patientName ? (
                          <div>
                            <div className="font-medium text-sm">{bed.patientName}</div>
                            <div className="text-xs text-gray-500">{bed.patientId}</div>
                          </div>
                        ) : (
                          <span className="text-gray-400">Unassigned</span>
                        )}
                      </TableCell>
                      <TableCell className="text-sm">
                        {bed.admissionDate || "-"}
                      </TableCell>
                      <TableCell>
                        {bed.hasMonitoring ? (
                          <Badge variant="default" className="bg-blue-50 text-blue-700">
                            <Activity className="h-3 w-3 mr-1" />
                            Monitored
                          </Badge>
                        ) : (
                          <span className="text-gray-400">Standard</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => {
                              setEditingBed(bed);
                              setShowBedModal(true);
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => handleDeleteBed(bed.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Allocation Rules Tab */}
        <TabsContent value="allocation" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Bed Allocation Rules</CardTitle>
                <CardDescription>Configure automatic bed assignment policies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-assign beds on admission</Label>
                    <p className="text-sm text-gray-500">Automatically assign available beds</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Priority by severity</Label>
                    <p className="text-sm text-gray-500">High-severity patients get priority</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Gender-based allocation</Label>
                    <p className="text-sm text-gray-500">Separate wards by gender where possible</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Age-based pediatric allocation</Label>
                    <p className="text-sm text-gray-500">Auto-assign children to pediatric ward</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div>
                  <Label>Maximum occupancy threshold</Label>
                  <Select defaultValue="85">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="75">75%</SelectItem>
                      <SelectItem value="80">80%</SelectItem>
                      <SelectItem value="85">85%</SelectItem>
                      <SelectItem value="90">90%</SelectItem>
                      <SelectItem value="95">95%</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cleaning & Maintenance</CardTitle>
                <CardDescription>Configure bed maintenance and cleaning schedules</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Standard cleaning time (minutes)</Label>
                  <Input type="number" defaultValue="30" min="15" max="120" />
                </div>

                <div>
                  <Label>Deep cleaning interval (days)</Label>
                  <Input type="number" defaultValue="7" min="1" max="30" />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-block for cleaning</Label>
                    <p className="text-sm text-gray-500">Block bed during cleaning</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Maintenance notifications</Label>
                    <p className="text-sm text-gray-500">Alert staff for scheduled maintenance</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div>
                  <Label>Maintenance window</Label>
                  <Select defaultValue="night">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning (6AM-12PM)</SelectItem>
                      <SelectItem value="afternoon">Afternoon (12PM-6PM)</SelectItem>
                      <SelectItem value="evening">Evening (6PM-10PM)</SelectItem>
                      <SelectItem value="night">Night (10PM-6AM)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Ward Capacity Alerts */}
          <Card>
            <CardHeader>
              <CardTitle>Capacity Alerts</CardTitle>
              <CardDescription>Configure alerts for ward capacity management</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-yellow-900">Warning Level</div>
                        <div className="text-sm text-yellow-700 mt-1">75% occupancy reached</div>
                        <div className="text-xs text-yellow-600 mt-1">Notify: Ward Manager</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-red-900">Critical Level</div>
                        <div className="text-sm text-red-700 mt-1">90% occupancy reached</div>
                        <div className="text-xs text-red-600 mt-1">Notify: Hospital Administration</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-green-900">Optimal Level</div>
                        <div className="text-sm text-green-700 mt-1">Below 75% occupancy</div>
                        <div className="text-xs text-green-600 mt-1">Normal operations</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add/Edit Ward Modal */}
      {showWardModal && (
        <Dialog open={showWardModal} onOpenChange={setShowWardModal}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingWard ? 'Edit Ward' : 'Add New Ward'}
              </DialogTitle>
              <DialogDescription>
                Configure ward details and nursing assignments
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Ward Name</Label>
                <Input placeholder="e.g., Cardiology Ward" defaultValue={editingWard?.name} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Ward Code</Label>
                  <Input placeholder="e.g., CARD" defaultValue={editingWard?.code} />
                </div>
                <div>
                  <Label>Capacity</Label>
                  <Input type="number" placeholder="20" defaultValue={editingWard?.capacity} />
                </div>
              </div>
              <div>
                <Label>Department</Label>
                <Select defaultValue={editingWard?.department}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Internal Medicine">Internal Medicine</SelectItem>
                    <SelectItem value="Surgery">Surgery</SelectItem>
                    <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                    <SelectItem value="Obstetrics & Gynecology">Obstetrics & Gynecology</SelectItem>
                    <SelectItem value="Cardiology">Cardiology</SelectItem>
                    <SelectItem value="Critical Care">Critical Care</SelectItem>
                    <SelectItem value="Orthopedics">Orthopedics</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Floor/Location</Label>
                <Select defaultValue={editingWard?.floor}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select floor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Ground Floor">Ground Floor</SelectItem>
                    <SelectItem value="1st Floor">1st Floor</SelectItem>
                    <SelectItem value="2nd Floor">2nd Floor</SelectItem>
                    <SelectItem value="3rd Floor">3rd Floor</SelectItem>
                    <SelectItem value="4th Floor">4th Floor</SelectItem>
                    <SelectItem value="5th Floor">5th Floor</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Head Nurse</Label>
                <Input placeholder="Nurse Name" defaultValue={editingWard?.headNurse} />
              </div>
              <div>
                <Label>Specialization</Label>
                <Select defaultValue={editingWard?.specialization}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select specialization" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="General">General</SelectItem>
                    <SelectItem value="Critical Care">Critical Care</SelectItem>
                    <SelectItem value="Pediatric">Pediatric</SelectItem>
                    <SelectItem value="Maternity">Maternity</SelectItem>
                    <SelectItem value="Surgical">Surgical</SelectItem>
                    <SelectItem value="Isolation">Isolation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="active" defaultChecked={editingWard?.isActive} />
                <Label htmlFor="active">Ward is active</Label>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowWardModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveWard}>
                  {editingWard ? 'Update' : 'Add'} Ward
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Add/Edit Bed Modal */}
      {showBedModal && (
        <Dialog open={showBedModal} onOpenChange={setShowBedModal}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingBed ? 'Edit Bed' : 'Add New Bed'}
              </DialogTitle>
              <DialogDescription>
                Configure bed details and capabilities
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>Bed Number</Label>
                <Input placeholder="e.g., ICU-03" defaultValue={editingBed?.number} />
              </div>
              <div>
                <Label>Ward Assignment</Label>
                <Select defaultValue={editingBed?.wardId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select ward" />
                  </SelectTrigger>
                  <SelectContent>
                    {wards.filter(w => w.isActive).map(ward => (
                      <SelectItem key={ward.id} value={ward.id}>
                        {ward.name} ({ward.code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Bed Type</Label>
                <Select defaultValue={editingBed?.type}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select bed type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Standard">Standard</SelectItem>
                    <SelectItem value="ICU">ICU</SelectItem>
                    <SelectItem value="Pediatric">Pediatric</SelectItem>
                    <SelectItem value="Maternity">Maternity</SelectItem>
                    <SelectItem value="Isolation">Isolation</SelectItem>
                    <SelectItem value="Private">Private</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Current Status</Label>
                <Select defaultValue={editingBed?.status}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Available">Available</SelectItem>
                    <SelectItem value="Occupied">Occupied</SelectItem>
                    <SelectItem value="Maintenance">Maintenance</SelectItem>
                    <SelectItem value="Reserved">Reserved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="monitoring" defaultChecked={editingBed?.hasMonitoring} />
                <Label htmlFor="monitoring">Has monitoring equipment</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch id="bed-active" defaultChecked={editingBed?.isActive} />
                <Label htmlFor="bed-active">Bed is active</Label>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setShowBedModal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSaveBed}>
                  {editingBed ? 'Update' : 'Add'} Bed
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}