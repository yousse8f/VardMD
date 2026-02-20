import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../ui/dialog";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import { Label } from "../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Textarea } from "../../ui/textarea";
import { Switch } from "../../ui/switch";
import { Badge } from "../../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Checkbox } from "../../ui/checkbox";
import { Progress } from "../../ui/progress";
import { toast } from "sonner@2.0.3";
import { 
  FlaskConical, 
  Scan, 
  Plus,
  Calendar,
  Package,
  Users,
  Clock,
  CheckCircle,
  Info,
  AlertCircle,
  Settings,
  FileText,
  Upload,
  Download
} from "lucide-react";

interface LabReportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  reportType: string;
  onReportGenerated: (report: any) => void;
}

interface AddTestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onTestAdded: (test: any) => void;
}

interface ScheduleBatchProcessingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBatchScheduled: (batch: any) => void;
}

interface AssignToStaffModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedOrders: any[];
  onOrdersAssigned: (assignments: any) => void;
}

interface TestActionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  test: any;
  action: 'edit' | 'settings' | 'view';
  onTestUpdated: (test: any) => void;
}

interface OrderActionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: any;
  action: 'assign' | 'reschedule' | 'priority' | 'view';
  onOrderUpdated: (order: any) => void;
}

export function AddTestModal({ open, onOpenChange, onTestAdded }: AddTestModalProps) {
  const [testData, setTestData] = useState({
    name: '',
    category: 'hematology',
    cost: '',
    tat: '4',
    description: '',
    specimen: 'blood',
    units: '',
    normalRange: '',
    methodology: '',
    isActive: true,
    requiresApproval: false,
    urgentTAT: '2',
    equipment: '',
    qcFrequency: 'daily'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!testData.name || !testData.cost) {
      toast.error("Please fill in all required fields");
      return;
    }

    const newTest = {
      ...testData,
      id: Math.random().toString(36).substr(2, 9),
      volume: 0,
      status: testData.isActive ? 'active' : 'inactive',
      createdDate: new Date().toISOString().split('T')[0]
    };

    onTestAdded(newTest);
    toast.success(`Test "${testData.name}" has been added to the catalog`);
    
    // Reset form
    setTestData({
      name: '',
      category: 'hematology',
      cost: '',
      tat: '4',
      description: '',
      specimen: 'blood',
      units: '',
      normalRange: '',
      methodology: '',
      isActive: true,
      requiresApproval: false,
      urgentTAT: '2',
      equipment: '',
      qcFrequency: 'daily'
    });
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Add New Test to Catalog
          </DialogTitle>
          <DialogDescription>
            Create a new laboratory test or imaging study for the catalog
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="clinical">Clinical Details</TabsTrigger>
            <TabsTrigger value="operations">Operations</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Test Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Complete Blood Count"
                  value={testData.name}
                  onChange={(e) => setTestData({ ...testData, name: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select 
                  value={testData.category} 
                  onValueChange={(value) => setTestData({ ...testData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hematology">Hematology</SelectItem>
                    <SelectItem value="chemistry">Chemistry</SelectItem>
                    <SelectItem value="imaging">Imaging</SelectItem>
                    <SelectItem value="microbiology">Microbiology</SelectItem>
                    <SelectItem value="immunology">Immunology</SelectItem>
                    <SelectItem value="pathology">Pathology</SelectItem>
                    <SelectItem value="molecular">Molecular Diagnostics</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cost">Cost (₦) *</Label>
                <Input
                  id="cost"
                  placeholder="e.g., 3500"
                  value={testData.cost}
                  onChange={(e) => setTestData({ ...testData, cost: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tat">Standard TAT (hours)</Label>
                <Select 
                  value={testData.tat} 
                  onValueChange={(value) => setTestData({ ...testData, tat: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select TAT" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 hour</SelectItem>
                    <SelectItem value="2">2 hours</SelectItem>
                    <SelectItem value="4">4 hours</SelectItem>
                    <SelectItem value="6">6 hours</SelectItem>
                    <SelectItem value="12">12 hours</SelectItem>
                    <SelectItem value="24">24 hours</SelectItem>
                    <SelectItem value="48">48 hours</SelectItem>
                    <SelectItem value="72">72 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="urgentTAT">Urgent TAT (hours)</Label>
                <Select 
                  value={testData.urgentTAT} 
                  onValueChange={(value) => setTestData({ ...testData, urgentTAT: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select urgent TAT" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0.5">30 minutes</SelectItem>
                    <SelectItem value="1">1 hour</SelectItem>
                    <SelectItem value="2">2 hours</SelectItem>
                    <SelectItem value="4">4 hours</SelectItem>
                    <SelectItem value="6">6 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="specimen">Specimen Type</Label>
                <Select 
                  value={testData.specimen} 
                  onValueChange={(value) => setTestData({ ...testData, specimen: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select specimen" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="blood">Blood</SelectItem>
                    <SelectItem value="serum">Serum</SelectItem>
                    <SelectItem value="plasma">Plasma</SelectItem>
                    <SelectItem value="urine">Urine</SelectItem>
                    <SelectItem value="stool">Stool</SelectItem>
                    <SelectItem value="tissue">Tissue</SelectItem>
                    <SelectItem value="n/a">N/A (Imaging)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Brief description of the test..."
                value={testData.description}
                onChange={(e) => setTestData({ ...testData, description: e.target.value })}
                rows={3}
              />
            </div>
          </TabsContent>

          <TabsContent value="clinical" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="units">Units</Label>
                <Input
                  id="units"
                  placeholder="e.g., g/dL, mg/mL, cells/μL"
                  value={testData.units}
                  onChange={(e) => setTestData({ ...testData, units: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="methodology">Methodology</Label>
                <Input
                  id="methodology"
                  placeholder="e.g., Automated hematology analyzer"
                  value={testData.methodology}
                  onChange={(e) => setTestData({ ...testData, methodology: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="normalRange">Normal Range</Label>
              <Textarea
                id="normalRange"
                placeholder="e.g., Male: 13.5-17.5 g/dL, Female: 12.0-16.0 g/dL"
                value={testData.normalRange}
                onChange={(e) => setTestData({ ...testData, normalRange: e.target.value })}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="equipment">Required Equipment</Label>
              <Input
                id="equipment"
                placeholder="e.g., Sysmex XN-1000, GE Ultrasound"
                value={testData.equipment}
                onChange={(e) => setTestData({ ...testData, equipment: e.target.value })}
              />
            </div>
          </TabsContent>

          <TabsContent value="operations" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="qcFrequency">Quality Control Frequency</Label>
              <Select 
                value={testData.qcFrequency} 
                onValueChange={(value) => setTestData({ ...testData, qcFrequency: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select QC frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="each-batch">Each Batch</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Active Status</Label>
                  <p className="text-sm text-muted-foreground">Enable this test for ordering</p>
                </div>
                <Switch
                  checked={testData.isActive}
                  onCheckedChange={(checked) => setTestData({ ...testData, isActive: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Requires Supervisor Approval</Label>
                  <p className="text-sm text-muted-foreground">Results need supervisor review before release</p>
                </div>
                <Switch
                  checked={testData.requiresApproval}
                  onCheckedChange={(checked) => setTestData({ ...testData, requiresApproval: checked })}
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            <CheckCircle className="mr-2 h-4 w-4" />
            Add Test to Catalog
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ScheduleBatchProcessingModal({ open, onOpenChange, onBatchScheduled }: ScheduleBatchProcessingModalProps) {
  const [batchData, setBatchData] = useState({
    batchName: '',
    scheduleDate: '',
    scheduleTime: '',
    testCategories: [] as string[],
    staffAssignment: 'auto',
    maxOrders: 50,
    priority: 'routine',
    instructions: ''
  });

  const handleSubmit = () => {
    if (!batchData.batchName || !batchData.scheduleDate) {
      toast.error("Please fill in all required fields");
      return;
    }

    const batch = {
      ...batchData,
      id: Math.random().toString(36).substr(2, 9),
      status: 'scheduled',
      createdDate: new Date().toISOString(),
      ordersCount: 0
    };

    onBatchScheduled(batch);
    toast.success(`Batch processing "${batchData.batchName}" has been scheduled`);
    onOpenChange(false);
  };

  const handleCategoryToggle = (category: string, checked: boolean) => {
    if (checked) {
      setBatchData({
        ...batchData,
        testCategories: [...batchData.testCategories, category]
      });
    } else {
      setBatchData({
        ...batchData,
        testCategories: batchData.testCategories.filter(c => c !== category)
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Schedule Batch Processing
          </DialogTitle>
          <DialogDescription>
            Schedule automated processing for multiple lab orders
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="batchName">Batch Name *</Label>
              <Input
                id="batchName"
                placeholder="e.g., Morning Lab Batch"
                value={batchData.batchName}
                onChange={(e) => setBatchData({ ...batchData, batchName: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">Priority Level</Label>
              <Select 
                value={batchData.priority} 
                onValueChange={(value) => setBatchData({ ...batchData, priority: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="routine">Routine</SelectItem>
                  <SelectItem value="stat">STAT</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="scheduleDate">Schedule Date *</Label>
              <Input
                id="scheduleDate"
                type="date"
                value={batchData.scheduleDate}
                onChange={(e) => setBatchData({ ...batchData, scheduleDate: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="scheduleTime">Schedule Time</Label>
              <Input
                id="scheduleTime"
                type="time"
                value={batchData.scheduleTime}
                onChange={(e) => setBatchData({ ...batchData, scheduleTime: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxOrders">Maximum Orders</Label>
              <Input
                id="maxOrders"
                type="number"
                value={batchData.maxOrders}
                onChange={(e) => setBatchData({ ...batchData, maxOrders: parseInt(e.target.value) })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="staffAssignment">Staff Assignment</Label>
              <Select 
                value={batchData.staffAssignment} 
                onValueChange={(value) => setBatchData({ ...batchData, staffAssignment: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="auto">Auto-assign</SelectItem>
                  <SelectItem value="biodun">Biodun Adeyemi</SelectItem>
                  <SelectItem value="kemi">Dr. Kemi Bakare</SelectItem>
                  <SelectItem value="manual">Manual assignment</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Test Categories to Include</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {[
                  'Hematology',
                  'Chemistry', 
                  'Microbiology',
                  'Immunology',
                  'Imaging',
                  'Pathology'
                ].map((category) => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox 
                      id={category}
                      checked={batchData.testCategories.includes(category)}
                      onCheckedChange={(checked) => handleCategoryToggle(category, checked as boolean)}
                    />
                    <Label htmlFor={category} className="text-sm">{category}</Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-2">
            <Label htmlFor="instructions">Special Instructions</Label>
            <Textarea
              id="instructions"
              placeholder="Any special handling or processing instructions..."
              value={batchData.instructions}
              onChange={(e) => setBatchData({ ...batchData, instructions: e.target.value })}
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            <Calendar className="mr-2 h-4 w-4" />
            Schedule Batch
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function AssignToStaffModal({ open, onOpenChange, selectedOrders, onOrdersAssigned }: AssignToStaffModalProps) {
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [assignmentMode, setAssignmentMode] = useState<'bulk' | 'individual'>('bulk');
  const [bulkStaffMember, setBulkStaffMember] = useState('');

  const staffMembers = [
    { id: 'biodun', name: 'Biodun Adeyemi', role: 'Lab Technologist', specialties: ['Hematology', 'Chemistry'] },
    { id: 'kemi', name: 'Dr. Kemi Bakare', role: 'Radiologist', specialties: ['Imaging', 'Ultrasound'] },
    { id: 'funmi', name: 'Funmi Ogundipe', role: 'Lab Technician', specialties: ['Microbiology'] },
    { id: 'tunde', name: 'Tunde Olatunji', role: 'Lab Technologist', specialties: ['Chemistry', 'Immunology'] }
  ];

  const handleSubmit = () => {
    if (assignmentMode === 'bulk' && !bulkStaffMember) {
      toast.error("Please select a staff member for bulk assignment");
      return;
    }

    if (assignmentMode === 'individual') {
      const unassigned = selectedOrders.filter(order => !assignments[order.id]);
      if (unassigned.length > 0) {
        toast.error(`Please assign all orders. ${unassigned.length} orders remain unassigned.`);
        return;
      }
    }

    const finalAssignments = assignmentMode === 'bulk' 
      ? Object.fromEntries(selectedOrders.map(order => [order.id, bulkStaffMember]))
      : assignments;

    onOrdersAssigned(finalAssignments);
    toast.success(`${selectedOrders.length} orders have been assigned to staff`);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Assign Orders to Staff
          </DialogTitle>
          <DialogDescription>
            Assign {selectedOrders.length} selected orders to laboratory staff members
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                checked={assignmentMode === 'bulk'}
                onChange={() => setAssignmentMode('bulk')}
              />
              <span>Bulk Assignment</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                checked={assignmentMode === 'individual'}
                onChange={() => setAssignmentMode('individual')}
              />
              <span>Individual Assignment</span>
            </label>
          </div>

          {assignmentMode === 'bulk' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Bulk Assignment</CardTitle>
                <p className="text-sm text-muted-foreground">Assign all selected orders to one staff member</p>
              </CardHeader>
              <CardContent>
                <Select value={bulkStaffMember} onValueChange={setBulkStaffMember}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select staff member" />
                  </SelectTrigger>
                  <SelectContent>
                    {staffMembers.map((staff) => (
                      <SelectItem key={staff.id} value={staff.id}>
                        {staff.name} - {staff.role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          )}

          {assignmentMode === 'individual' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Individual Assignments</CardTitle>
                <p className="text-sm text-muted-foreground">Assign each order to specific staff members</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {selectedOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          {order.test?.includes('X-Ray') || order.test?.includes('Ultrasound') ? (
                            <Scan className="h-4 w-4 text-primary" />
                          ) : (
                            <FlaskConical className="h-4 w-4 text-primary" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{order.id}</p>
                          <p className="text-xs text-muted-foreground">{order.test}</p>
                        </div>
                      </div>
                      <div className="w-48">
                        <Select 
                          value={assignments[order.id] || ''} 
                          onValueChange={(value) => setAssignments({ ...assignments, [order.id]: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Assign to..." />
                          </SelectTrigger>
                          <SelectContent>
                            {staffMembers.map((staff) => (
                              <SelectItem key={staff.id} value={staff.id}>
                                {staff.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Available Staff</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {staffMembers.map((staff) => (
                  <div key={staff.id} className="p-3 border rounded-lg">
                    <p className="font-medium">{staff.name}</p>
                    <p className="text-sm text-muted-foreground">{staff.role}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {staff.specialties.map((specialty) => (
                        <Badge key={specialty} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            <Users className="mr-2 h-4 w-4" />
            Assign Orders
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function TestActionModal({ open, onOpenChange, test, action, onTestUpdated }: TestActionModalProps) {
  const [testData, setTestData] = useState(test || {});

  const handleSubmit = () => {
    onTestUpdated(testData);
    toast.success(`Test "${testData.name}" has been updated`);
    onOpenChange(false);
  };

  if (action === 'view') {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {test?.category === 'Imaging' ? <Scan className="h-5 w-5" /> : <FlaskConical className="h-5 w-5" />}
              Test Details - {test?.name}
            </DialogTitle>
            <DialogDescription>
              View detailed information about this test
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <Label className="text-xs text-muted-foreground">Category</Label>
                <p>{test?.category}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Cost</Label>
                <p>{test?.cost}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">TAT</Label>
                <p>{test?.tat}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Monthly Volume</Label>
                <p>{test?.volume} orders</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Status</Label>
                <Badge variant={test?.status === 'active' ? 'default' : 'secondary'}>
                  {test?.status}
                </Badge>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button onClick={() => onOpenChange(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            {action === 'edit' ? 'Edit Test' : 'Test Settings'} - {test?.name}
          </DialogTitle>
          <DialogDescription>
            {action === 'edit' ? 'Update test information and settings' : 'Configure test parameters and settings'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="cost">Cost (₦)</Label>
              <Input
                id="cost"
                value={testData.cost || ''}
                onChange={(e) => setTestData({ ...testData, cost: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tat">Turnaround Time</Label>
              <Select 
                value={testData.tat || ''} 
                onValueChange={(value) => setTestData({ ...testData, tat: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2 hours">2 hours</SelectItem>
                  <SelectItem value="4 hours">4 hours</SelectItem>
                  <SelectItem value="6 hours">6 hours</SelectItem>
                  <SelectItem value="24 hours">24 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Active Status</Label>
              <p className="text-sm text-muted-foreground">Enable this test for ordering</p>
            </div>
            <Switch
              checked={testData.status === 'active'}
              onCheckedChange={(checked) => setTestData({ 
                ...testData, 
                status: checked ? 'active' : 'inactive' 
              })}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function OrderActionModal({ open, onOpenChange, order, action, onOrderUpdated }: OrderActionModalProps) {
  const [orderData, setOrderData] = useState(order || {});

  const handleSubmit = () => {
    onOrderUpdated(orderData);
    toast.success(`Order ${orderData.id} has been updated`);
    onOpenChange(false);
  };

  if (action === 'view') {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {order?.test?.includes('X-Ray') || order?.test?.includes('Ultrasound') ? 
                <Scan className="h-5 w-5" /> : <FlaskConical className="h-5 w-5" />}
              Order Details - {order?.id}
            </DialogTitle>
            <DialogDescription>
              View detailed information about this lab order
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <Label className="text-xs text-muted-foreground">Patient</Label>
                <p>{order?.patient}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Test</Label>
                <p>{order?.test}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Priority</Label>
                <Badge variant={order?.priority === 'Urgent' ? 'destructive' : 'secondary'}>
                  {order?.priority}
                </Badge>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Status</Label>
                <Badge>{order?.status}</Badge>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Order Time</Label>
                <p>{order?.orderTime}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Estimated TAT</Label>
                <p>{order?.estimatedTAT}</p>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground">Assigned To</Label>
                <p>{order?.assignedTo}</p>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button onClick={() => onOpenChange(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {action === 'assign' ? 'Assign Order' : 
             action === 'reschedule' ? 'Reschedule Order' : 
             'Change Priority'} - {order?.id}
          </DialogTitle>
          <DialogDescription>
            {action === 'assign' ? 'Assign this order to a staff member' : 
             action === 'reschedule' ? 'Change the scheduled time for this order' : 
             'Update the priority level for this order'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {action === 'assign' && (
            <div className="space-y-2">
              <Label>Assign to Staff Member</Label>
              <Select 
                value={orderData.assignedTo || ''} 
                onValueChange={(value) => setOrderData({ ...orderData, assignedTo: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select staff member" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Biodun Adeyemi">Biodun Adeyemi</SelectItem>
                  <SelectItem value="Dr. Kemi Bakare">Dr. Kemi Bakare</SelectItem>
                  <SelectItem value="Funmi Ogundipe">Funmi Ogundipe</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {action === 'priority' && (
            <div className="space-y-2">
              <Label>Priority Level</Label>
              <Select 
                value={orderData.priority || ''} 
                onValueChange={(value) => setOrderData({ ...orderData, priority: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Urgent">Urgent</SelectItem>
                  <SelectItem value="Routine">Routine</SelectItem>
                  <SelectItem value="STAT">STAT</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {action === 'reschedule' && (
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>New Date</Label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <Label>New Time</Label>
                <Input type="time" />
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            Update Order
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function LabReportModal({ open, onOpenChange, reportType, onReportGenerated }: LabReportModalProps) {
  const [reportConfig, setReportConfig] = useState({
    title: '',
    dateRange: 'last-30-days',
    customStartDate: '',
    customEndDate: '',
    format: 'pdf',
    includeCharts: true,
    emailDelivery: false,
    emailAddress: ''
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const getReportTypeInfo = () => {
    const types = {
      'turnaround': {
        title: 'Turnaround Times Report',
        description: 'Processing times and efficiency metrics for lab tests'
      },
      'volume': {
        title: 'Test Volume Analytics',
        description: 'Test volumes, trends, and capacity analysis'
      },
      'quality': {
        title: 'Quality Metrics Report',
        description: 'Error rates, repeat tests, and quality control data'
      }
    };
    return types[reportType as keyof typeof types] || types.turnaround;
  };

  const handleGenerate = () => {
    if (!reportConfig.title) {
      toast.error("Please enter a report title");
      return;
    }

    setIsGenerating(true);
    setProgress(0);

    // Simulate report generation
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          
          const report = {
            id: Math.random().toString(36).substr(2, 9),
            ...reportConfig,
            type: reportType,
            generatedDate: new Date().toISOString(),
            status: 'completed'
          };

          onReportGenerated(report);
          toast.success(`${getReportTypeInfo().title} has been generated successfully`);
          onOpenChange(false);
          
          return 100;
        }
        return prev + 20;
      });
    }, 500);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Generate {getReportTypeInfo().title}
          </DialogTitle>
          <DialogDescription>
            {getReportTypeInfo().description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Report Title *</Label>
              <Input
                id="title"
                placeholder={`e.g., ${getReportTypeInfo().title} - ${new Date().toLocaleDateString()}`}
                value={reportConfig.title}
                onChange={(e) => setReportConfig({ ...reportConfig, title: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dateRange">Date Range</Label>
              <Select 
                value={reportConfig.dateRange} 
                onValueChange={(value) => setReportConfig({ ...reportConfig, dateRange: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last-7-days">Last 7 days</SelectItem>
                  <SelectItem value="last-30-days">Last 30 days</SelectItem>
                  <SelectItem value="last-90-days">Last 90 days</SelectItem>
                  <SelectItem value="this-month">This month</SelectItem>
                  <SelectItem value="last-month">Last month</SelectItem>
                  <SelectItem value="custom">Custom range</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {reportConfig.dateRange === 'custom' && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="customStartDate">Start Date</Label>
                  <Input
                    id="customStartDate"
                    type="date"
                    value={reportConfig.customStartDate}
                    onChange={(e) => setReportConfig({ ...reportConfig, customStartDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="customEndDate">End Date</Label>
                  <Input
                    id="customEndDate"
                    type="date"
                    value={reportConfig.customEndDate}
                    onChange={(e) => setReportConfig({ ...reportConfig, customEndDate: e.target.value })}
                  />
                </div>
              </>
            )}

            <div className="space-y-2">
              <Label htmlFor="format">Report Format</Label>
              <Select 
                value={reportConfig.format} 
                onValueChange={(value) => setReportConfig({ ...reportConfig, format: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF Document</SelectItem>
                  <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                  <SelectItem value="csv">CSV Data File</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Include Charts and Visualizations</Label>
                <p className="text-sm text-muted-foreground">Add graphs and charts to make data more visual</p>
              </div>
              <Switch
                checked={reportConfig.includeCharts}
                onCheckedChange={(checked) => setReportConfig({ ...reportConfig, includeCharts: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Email Delivery</Label>
                <p className="text-sm text-muted-foreground">Send report via email when ready</p>
              </div>
              <Switch
                checked={reportConfig.emailDelivery}
                onCheckedChange={(checked) => setReportConfig({ ...reportConfig, emailDelivery: checked })}
              />
            </div>

            {reportConfig.emailDelivery && (
              <div className="space-y-2">
                <Label htmlFor="emailAddress">Email Address</Label>
                <Input
                  id="emailAddress"
                  type="email"
                  placeholder="Enter email address"
                  value={reportConfig.emailAddress}
                  onChange={(e) => setReportConfig({ ...reportConfig, emailAddress: e.target.value })}
                />
              </div>
            )}
          </div>

          {isGenerating && (
            <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Generating report...</span>
                  <span className="text-sm">{progress}%</span>
                </div>
                <Progress value={progress} className="w-full" />
              </CardContent>
            </Card>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isGenerating}>
            Cancel
          </Button>
          <Button onClick={handleGenerate} disabled={isGenerating}>
            {isGenerating ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <FileText className="mr-2 h-4 w-4" />
                Generate Report
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}