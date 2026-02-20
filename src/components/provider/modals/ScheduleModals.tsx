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
import { Progress } from "../../ui/progress";
import { toast } from "sonner@2.0.3";
import { 
  Clock, 
  Calendar, 
  Upload,
  Download,
  FileText,
  Settings,
  CheckCircle,
  AlertCircle,
  Info,
  Users,
  CalendarDays,
  CalendarCheck,
  Plus,
  X,
  Save,
  Copy,
  RefreshCw
} from "lucide-react";

interface SetupScheduleModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onScheduleSetup: (schedule: any) => void;
}

interface BulkImportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onImportComplete: (data: any) => void;
}

interface ScheduleTemplateModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onTemplateCreated: (template: any) => void;
}

export function SetupScheduleModal({ open, onOpenChange, onScheduleSetup }: SetupScheduleModalProps) {
  const [activeStep, setActiveStep] = useState(1);
  const [scheduleData, setScheduleData] = useState({
    provider: '',
    scheduleType: 'weekly',
    effectiveDate: '',
    endDate: '',
    timeSlots: [
      { day: 'monday', enabled: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
      { day: 'tuesday', enabled: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
      { day: 'wednesday', enabled: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
      { day: 'thursday', enabled: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
      { day: 'friday', enabled: true, startTime: '09:00', endTime: '13:00', breakStart: '', breakEnd: '' },
      { day: 'saturday', enabled: false, startTime: '10:00', endTime: '14:00', breakStart: '', breakEnd: '' },
      { day: 'sunday', enabled: false, startTime: '10:00', endTime: '14:00', breakStart: '', breakEnd: '' }
    ],
    consultationDuration: 30,
    bufferTime: 5,
    maxAdvanceBooking: 30,
    allowSameDayBooking: true,
    autoConfirm: true
  });

  const handleNext = () => {
    if (activeStep < 4) {
      setActiveStep(activeStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    onScheduleSetup(scheduleData);
    toast.success("Schedule has been set up successfully!");
    onOpenChange(false);
    setActiveStep(1);
  };

  const updateTimeSlot = (day: string, field: string, value: string | boolean) => {
    const updatedSlots = scheduleData.timeSlots.map(slot => 
      slot.day === day ? { ...slot, [field]: value } : slot
    );
    setScheduleData({ ...scheduleData, timeSlots: updatedSlots });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CalendarCheck className="h-5 w-5" />
            Set Up Provider Schedule
          </DialogTitle>
          <DialogDescription>
            Create a comprehensive schedule for your healthcare provider
          </DialogDescription>
        </DialogHeader>

        {/* Progress Steps */}
        <div className="flex items-center space-x-2 mb-6">
          {[1, 2, 3, 4].map((step) => (
            <div key={step} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                step <= activeStep ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {step}
              </div>
              {step < 4 && (
                <div className={`w-8 h-px ${step < activeStep ? 'bg-primary' : 'bg-muted'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Basic Information */}
        {activeStep === 1 && (
          <div className="space-y-4">
            <h3 className="font-medium">Basic Schedule Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Select Provider</Label>
                <Select 
                  value={scheduleData.provider} 
                  onValueChange={(value) => setScheduleData({ ...scheduleData, provider: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a provider" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dr-adebayo">Dr. Adebayo Okafor - Cardiologist</SelectItem>
                    <SelectItem value="dr-kemi">Dr. Kemi Bakare - Pediatrician</SelectItem>
                    <SelectItem value="nurse-funmi">Nurse Funmi Adeyemi - General Nursing</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Schedule Type</Label>
                <Select 
                  value={scheduleData.scheduleType} 
                  onValueChange={(value) => setScheduleData({ ...scheduleData, scheduleType: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="weekly">Weekly Recurring</SelectItem>
                    <SelectItem value="monthly">Monthly Pattern</SelectItem>
                    <SelectItem value="custom">Custom Date Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Effective Date</Label>
                <Input 
                  type="date" 
                  value={scheduleData.effectiveDate}
                  onChange={(e) => setScheduleData({ ...scheduleData, effectiveDate: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>End Date (Optional)</Label>
                <Input 
                  type="date" 
                  value={scheduleData.endDate}
                  onChange={(e) => setScheduleData({ ...scheduleData, endDate: e.target.value })}
                />
              </div>
            </div>

            <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <Info className="h-4 w-4 text-blue-600 mt-0.5" />
                  <div className="text-sm text-blue-700 dark:text-blue-300">
                    <p className="font-medium">Setting up a schedule</p>
                    <p>This will create time slots for patients to book appointments with the selected provider.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 2: Time Slots */}
        {activeStep === 2 && (
          <div className="space-y-4">
            <h3 className="font-medium">Weekly Time Slots</h3>
            
            <div className="space-y-3">
              {scheduleData.timeSlots.map((slot) => (
                <Card key={slot.day}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={slot.enabled}
                          onCheckedChange={(checked) => updateTimeSlot(slot.day, 'enabled', checked)}
                        />
                        <Label className="capitalize font-medium">{slot.day}</Label>
                      </div>
                      <Badge variant={slot.enabled ? 'default' : 'secondary'}>
                        {slot.enabled ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                    
                    {slot.enabled && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs">Start Time</Label>
                          <Input
                            type="time"
                            value={slot.startTime}
                            onChange={(e) => updateTimeSlot(slot.day, 'startTime', e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">End Time</Label>
                          <Input
                            type="time"
                            value={slot.endTime}
                            onChange={(e) => updateTimeSlot(slot.day, 'endTime', e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Break Start</Label>
                          <Input
                            type="time"
                            value={slot.breakStart}
                            onChange={(e) => updateTimeSlot(slot.day, 'breakStart', e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Break End</Label>
                          <Input
                            type="time"
                            value={slot.breakEnd}
                            onChange={(e) => updateTimeSlot(slot.day, 'breakEnd', e.target.value)}
                          />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Booking Settings */}
        {activeStep === 3 && (
          <div className="space-y-4">
            <h3 className="font-medium">Booking Configuration</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Consultation Duration (minutes)</Label>
                <Select 
                  value={scheduleData.consultationDuration.toString()} 
                  onValueChange={(value) => setScheduleData({ ...scheduleData, consultationDuration: parseInt(value) })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="20">20 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="45">45 minutes</SelectItem>
                    <SelectItem value="60">60 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Buffer Time Between Appointments (minutes)</Label>
                <Select 
                  value={scheduleData.bufferTime.toString()} 
                  onValueChange={(value) => setScheduleData({ ...scheduleData, bufferTime: parseInt(value) })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">No buffer</SelectItem>
                    <SelectItem value="5">5 minutes</SelectItem>
                    <SelectItem value="10">10 minutes</SelectItem>
                    <SelectItem value="15">15 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Maximum Advance Booking (days)</Label>
                <Input 
                  type="number" 
                  value={scheduleData.maxAdvanceBooking}
                  onChange={(e) => setScheduleData({ ...scheduleData, maxAdvanceBooking: parseInt(e.target.value) })}
                  placeholder="30"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Allow Same-Day Booking</Label>
                  <p className="text-sm text-muted-foreground">Patients can book appointments for today</p>
                </div>
                <Switch
                  checked={scheduleData.allowSameDayBooking}
                  onCheckedChange={(checked) => setScheduleData({ ...scheduleData, allowSameDayBooking: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Auto-Confirm Appointments</Label>
                  <p className="text-sm text-muted-foreground">Automatically confirm new bookings</p>
                </div>
                <Switch
                  checked={scheduleData.autoConfirm}
                  onCheckedChange={(checked) => setScheduleData({ ...scheduleData, autoConfirm: checked })}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Review */}
        {activeStep === 4 && (
          <div className="space-y-4">
            <h3 className="font-medium">Review Schedule Setup</h3>
            
            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label className="text-xs text-muted-foreground">Provider</Label>
                    <p>{scheduleData.provider.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Schedule Type</Label>
                    <p className="capitalize">{scheduleData.scheduleType}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Consultation Duration</Label>
                    <p>{scheduleData.consultationDuration} minutes</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Buffer Time</Label>
                    <p>{scheduleData.bufferTime} minutes</p>
                  </div>
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground">Active Days</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {scheduleData.timeSlots.filter(slot => slot.enabled).map(slot => (
                      <Badge key={slot.day} variant="secondary" className="capitalize">
                        {slot.day}: {slot.startTime} - {slot.endTime}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-green-50 dark:bg-green-950/20 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                  <div className="text-sm text-green-700 dark:text-green-300">
                    <p className="font-medium">Ready to Create Schedule</p>
                    <p>This will generate time slots and make them available for patient booking.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {activeStep > 1 && (
            <Button variant="outline" onClick={() => setActiveStep(activeStep - 1)}>
              Previous
            </Button>
          )}
          <Button onClick={handleNext}>
            {activeStep < 4 ? 'Next' : 'Create Schedule'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function BulkImportModal({ open, onOpenChange, onImportComplete }: BulkImportModalProps) {
  const [importStep, setImportStep] = useState(1);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [importData, setImportData] = useState<any>(null);
  const [validationResults, setValidationResults] = useState<any>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Simulate file processing
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setImportStep(2);
            
            // Mock validation results
            setValidationResults({
              totalRecords: 145,
              validRecords: 138,
              invalidRecords: 7,
              warnings: 12,
              errors: [
                "Row 23: Invalid time format for Dr. Smith",
                "Row 45: End time before start time for Dr. Johnson",
                "Row 67: Missing provider ID for schedule entry"
              ]
            });
            
            return 100;
          }
          return prev + 20;
        });
      }, 300);
    }
  };

  const handleImport = () => {
    onImportComplete({
      imported: validationResults?.validRecords || 0,
      errors: validationResults?.errors || []
    });
    toast.success(`Successfully imported ${validationResults?.validRecords || 0} schedule records`);
    onOpenChange(false);
    setImportStep(1);
    setUploadProgress(0);
  };

  const downloadTemplate = () => {
    toast.success("Schedule template downloaded to your device");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Bulk Import Schedules
          </DialogTitle>
          <DialogDescription>
            Import multiple provider schedules from a CSV or Excel file
          </DialogDescription>
        </DialogHeader>

        {importStep === 1 && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Step 1: Download Template</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Download the schedule import template to ensure your data is formatted correctly.
                </p>
                <Button variant="outline" onClick={downloadTemplate} className="w-full">
                  <Download className="mr-2 h-4 w-4" />
                  Download Schedule Template
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Step 2: Upload Your File</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-sm text-muted-foreground mb-4">
                    Drag and drop your schedule file here, or click to browse
                  </p>
                  <input
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="schedule-upload"
                  />
                  <Label htmlFor="schedule-upload" className="cursor-pointer">
                    <Button variant="outline">
                      Choose File
                    </Button>
                  </Label>
                </div>
                
                {uploadProgress > 0 && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span>Processing file...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <Progress value={uploadProgress} className="w-full" />
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {importStep === 2 && validationResults && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Validation Results</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{validationResults.validRecords}</div>
                    <div className="text-sm text-green-700 dark:text-green-300">Valid Records</div>
                  </div>
                  <div className="text-center p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">{validationResults.invalidRecords}</div>
                    <div className="text-sm text-red-700 dark:text-red-300">Invalid Records</div>
                  </div>
                </div>

                {validationResults.errors.length > 0 && (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-red-600">Errors Found:</Label>
                    <div className="max-h-32 overflow-y-auto space-y-1">
                      {validationResults.errors.map((error: string, index: number) => (
                        <div key={index} className="text-xs text-red-600 bg-red-50 dark:bg-red-950/20 p-2 rounded">
                          {error}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 mt-4">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-2">
                      <Info className="h-4 w-4 text-blue-600 mt-0.5" />
                      <div className="text-sm text-blue-700 dark:text-blue-300">
                        <p className="font-medium">Import Summary</p>
                        <p>{validationResults.validRecords} schedules will be imported. Invalid records will be skipped.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {importStep === 1 && (
            <Button disabled>
              Upload File First
            </Button>
          )}
          {importStep === 2 && (
            <Button onClick={handleImport}>
              <CheckCircle className="mr-2 h-4 w-4" />
              Import {validationResults?.validRecords || 0} Schedules
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function ScheduleTemplateModal({ open, onOpenChange, onTemplateCreated }: ScheduleTemplateModalProps) {
  const [templateData, setTemplateData] = useState({
    name: '',
    description: '',
    category: 'general',
    isDefault: false,
    timeSlots: [
      { day: 'monday', enabled: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
      { day: 'tuesday', enabled: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
      { day: 'wednesday', enabled: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
      { day: 'thursday', enabled: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
      { day: 'friday', enabled: true, startTime: '09:00', endTime: '13:00', breakStart: '', breakEnd: '' },
      { day: 'saturday', enabled: false, startTime: '10:00', endTime: '14:00', breakStart: '', breakEnd: '' },
      { day: 'sunday', enabled: false, startTime: '10:00', endTime: '14:00', breakStart: '', breakEnd: '' }
    ],
    settings: {
      consultationDuration: 30,
      bufferTime: 5,
      maxAdvanceBooking: 30,
      allowSameDayBooking: true,
      autoConfirm: true
    }
  });

  const [previewTemplate, setPreviewTemplate] = useState(false);

  const updateTimeSlot = (day: string, field: string, value: string | boolean) => {
    const updatedSlots = templateData.timeSlots.map(slot => 
      slot.day === day ? { ...slot, [field]: value } : slot
    );
    setTemplateData({ ...templateData, timeSlots: updatedSlots });
  };

  const handleSubmit = () => {
    if (!templateData.name) {
      toast.error("Please enter a template name");
      return;
    }

    const template = {
      ...templateData,
      id: Math.random().toString(36).substr(2, 9),
      createdDate: new Date().toISOString().split('T')[0],
      usageCount: 0
    };

    onTemplateCreated(template);
    toast.success(`Schedule template "${templateData.name}" has been created`);
    onOpenChange(false);
    
    // Reset form
    setTemplateData({
      name: '',
      description: '',
      category: 'general',
      isDefault: false,
      timeSlots: [
        { day: 'monday', enabled: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
        { day: 'tuesday', enabled: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
        { day: 'wednesday', enabled: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
        { day: 'thursday', enabled: true, startTime: '09:00', endTime: '17:00', breakStart: '12:00', breakEnd: '13:00' },
        { day: 'friday', enabled: true, startTime: '09:00', endTime: '13:00', breakStart: '', breakEnd: '' },
        { day: 'saturday', enabled: false, startTime: '10:00', endTime: '14:00', breakStart: '', breakEnd: '' },
        { day: 'sunday', enabled: false, startTime: '10:00', endTime: '14:00', breakStart: '', breakEnd: '' }
      ],
      settings: {
        consultationDuration: 30,
        bufferTime: 5,
        maxAdvanceBooking: 30,
        allowSameDayBooking: true,
        autoConfirm: true
      }
    });
  };

  const loadPresetTemplate = (preset: string) => {
    const presets = {
      'standard': {
        name: 'Standard Working Hours',
        description: 'Monday to Friday, 9 AM to 5 PM with lunch break',
        timeSlots: templateData.timeSlots.map(slot => ({
          ...slot,
          enabled: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'].includes(slot.day)
        }))
      },
      'extended': {
        name: 'Extended Hours',
        description: 'Monday to Saturday with extended evening hours',
        timeSlots: templateData.timeSlots.map(slot => ({
          ...slot,
          enabled: slot.day !== 'sunday',
          endTime: ['monday', 'tuesday', 'wednesday', 'thursday'].includes(slot.day) ? '20:00' : slot.endTime
        }))
      },
      'weekend': {
        name: 'Weekend Only',
        description: 'Saturday and Sunday availability',
        timeSlots: templateData.timeSlots.map(slot => ({
          ...slot,
          enabled: ['saturday', 'sunday'].includes(slot.day)
        }))
      }
    };

    const preset_data = presets[preset as keyof typeof presets];
    if (preset_data) {
      setTemplateData({
        ...templateData,
        name: preset_data.name,
        description: preset_data.description,
        timeSlots: preset_data.timeSlots
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Create Schedule Template
          </DialogTitle>
          <DialogDescription>
            Design a reusable schedule template for quick provider setup
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
            <TabsTrigger value="preview">Preview</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Template Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Standard Medical Practice Hours"
                  value={templateData.name}
                  onChange={(e) => setTemplateData({ ...templateData, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select 
                  value={templateData.category} 
                  onValueChange={(value) => setTemplateData({ ...templateData, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">General Practice</SelectItem>
                    <SelectItem value="specialist">Specialist</SelectItem>
                    <SelectItem value="emergency">Emergency</SelectItem>
                    <SelectItem value="nursing">Nursing</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Brief description of this template..."
                value={templateData.description}
                onChange={(e) => setTemplateData({ ...templateData, description: e.target.value })}
                rows={3}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Set as Default Template</Label>
                <p className="text-sm text-muted-foreground">Use this template as default for new providers</p>
              </div>
              <Switch
                checked={templateData.isDefault}
                onCheckedChange={(checked) => setTemplateData({ ...templateData, isDefault: checked })}
              />
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Start with Presets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <Button variant="outline" size="sm" onClick={() => loadPresetTemplate('standard')}>
                    Standard Hours
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => loadPresetTemplate('extended')}>
                    Extended Hours
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => loadPresetTemplate('weekend')}>
                    Weekend Only
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="schedule" className="space-y-4">
            <div className="space-y-3">
              {templateData.timeSlots.map((slot) => (
                <Card key={slot.day}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={slot.enabled}
                          onCheckedChange={(checked) => updateTimeSlot(slot.day, 'enabled', checked)}
                        />
                        <Label className="capitalize font-medium">{slot.day}</Label>
                      </div>
                      <Badge variant={slot.enabled ? 'default' : 'secondary'}>
                        {slot.enabled ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                    
                    {slot.enabled && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        <div className="space-y-1">
                          <Label className="text-xs">Start Time</Label>
                          <Input
                            type="time"
                            value={slot.startTime}
                            onChange={(e) => updateTimeSlot(slot.day, 'startTime', e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">End Time</Label>
                          <Input
                            type="time"
                            value={slot.endTime}
                            onChange={(e) => updateTimeSlot(slot.day, 'endTime', e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Break Start</Label>
                          <Input
                            type="time"
                            value={slot.breakStart}
                            onChange={(e) => updateTimeSlot(slot.day, 'breakStart', e.target.value)}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label className="text-xs">Break End</Label>
                          <Input
                            type="time"
                            value={slot.breakEnd}
                            onChange={(e) => updateTimeSlot(slot.day, 'breakEnd', e.target.value)}
                          />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Default Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Default Consultation Duration</Label>
                    <Select 
                      value={templateData.settings.consultationDuration.toString()} 
                      onValueChange={(value) => setTemplateData({ 
                        ...templateData, 
                        settings: { ...templateData.settings, consultationDuration: parseInt(value) }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="20">20 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="45">45 minutes</SelectItem>
                        <SelectItem value="60">60 minutes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Buffer Time</Label>
                    <Select 
                      value={templateData.settings.bufferTime.toString()} 
                      onValueChange={(value) => setTemplateData({ 
                        ...templateData, 
                        settings: { ...templateData.settings, bufferTime: parseInt(value) }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">No buffer</SelectItem>
                        <SelectItem value="5">5 minutes</SelectItem>
                        <SelectItem value="10">10 minutes</SelectItem>
                        <SelectItem value="15">15 minutes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Template Preview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label className="text-xs text-muted-foreground">Template Name</Label>
                    <p>{templateData.name || 'Untitled Template'}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Category</Label>
                    <p className="capitalize">{templateData.category}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Consultation Duration</Label>
                    <p>{templateData.settings.consultationDuration} minutes</p>
                  </div>
                  <div>
                    <Label className="text-xs text-muted-foreground">Buffer Time</Label>
                    <p>{templateData.settings.bufferTime} minutes</p>
                  </div>
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground">Weekly Schedule</Label>
                  <div className="grid grid-cols-7 gap-1 mt-2">
                    {templateData.timeSlots.map(slot => (
                      <div key={slot.day} className={`p-2 text-center text-xs rounded ${
                        slot.enabled ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                      }`}>
                        <div className="font-medium capitalize">{slot.day.slice(0, 3)}</div>
                        {slot.enabled && (
                          <div className="mt-1">
                            <div>{slot.startTime}</div>
                            <div>to</div>
                            <div>{slot.endTime}</div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {templateData.description && (
                  <div>
                    <Label className="text-xs text-muted-foreground">Description</Label>
                    <p className="text-sm">{templateData.description}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            <Save className="mr-2 h-4 w-4" />
            Create Template
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}