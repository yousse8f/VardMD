import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { 
  Heart, 
  Thermometer, 
  Activity,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Minus,
  Search,
  Filter,
  Plus,
  User,
  Calendar,
  Clock,
  Eye,
  BarChart3,
  LineChart,
  Gauge
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { ResponsiveContainer, ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

export function PatientMonitoring() {
  const [activeView, setActiveView] = useState<'alerts' | 'vitals' | 'trends'>('alerts');
  const [searchTerm, setSearchTerm] = useState("");
  const [filterWard, setFilterWard] = useState("all");
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [showVitalsModal, setShowVitalsModal] = useState(false);

  // Mock vital signs data
  const [vitalSigns] = useState([
    {
      id: 1,
      patientName: "Chioma Okoro",
      patientMrn: "MRN-001234",
      ward: "Medical Ward A",
      bed: "A01",
      temperature: 38.5,
      systolicBP: 145,
      diastolicBP: 95,
      pulse: 110,
      respiratoryRate: 22,
      oxygenSaturation: 96,
      recordedAt: "2025-08-29 14:30",
      recordedBy: "Nurse Nkechi Okafor",
      alerts: ["high_temp", "high_bp", "high_pulse"],
      notes: "Patient reports feeling feverish and dizzy"
    },
    {
      id: 2,
      patientName: "Ahmed Bello",
      patientMrn: "MRN-001235",
      ward: "Surgical Ward B",
      bed: "B08",
      temperature: 37.2,
      systolicBP: 130,
      diastolicBP: 80,
      pulse: 75,
      respiratoryRate: 16,
      oxygenSaturation: 98,
      recordedAt: "2025-08-29 13:45",
      recordedBy: "Nurse Grace Adebayo",
      alerts: [],
      notes: "Post-operative recovery stable"
    },
    {
      id: 3,
      patientName: "Kemi Adeyemi",
      patientMrn: "MRN-001236",
      ward: "ICU",
      bed: "ICU-05",
      temperature: 39.1,
      systolicBP: 90,
      diastolicBP: 55,
      pulse: 125,
      respiratoryRate: 28,
      oxygenSaturation: 88,
      recordedAt: "2025-08-29 14:15",
      recordedBy: "Nurse Blessing Okoro",
      alerts: ["critical_temp", "low_bp", "high_pulse", "low_o2"],
      notes: "Critical condition - pneumonia with respiratory distress"
    },
    {
      id: 4,
      patientName: "Ibrahim Musa",
      patientMrn: "MRN-001237",
      ward: "Cardiology Ward",
      bed: "C15",
      temperature: 36.8,
      systolicBP: 125,
      diastolicBP: 78,
      pulse: 68,
      respiratoryRate: 14,
      oxygenSaturation: 99,
      recordedAt: "2025-08-29 12:30",
      recordedBy: "Nurse Funmi Ajayi",
      alerts: [],
      notes: "Cardiac recovery progressing well"
    }
  ]);

  // Mock trends data for charts
  const [trendsData] = useState([
    {
      patientName: "Chioma Okoro",
      vitalsHistory: [
        { time: "08:00", temperature: 37.8, systolicBP: 140, pulse: 95 },
        { time: "12:00", temperature: 38.2, systolicBP: 142, pulse: 105 },
        { time: "14:30", temperature: 38.5, systolicBP: 145, pulse: 110 }
      ]
    },
    {
      patientName: "Kemi Adeyemi",
      vitalsHistory: [
        { time: "06:00", temperature: 38.9, systolicBP: 95, pulse: 120 },
        { time: "10:00", temperature: 39.0, systolicBP: 92, pulse: 122 },
        { time: "14:15", temperature: 39.1, systolicBP: 90, pulse: 125 }
      ]
    }
  ]);

  // Mock critical alerts
  const [criticalAlerts] = useState([
    {
      id: 1,
      patientName: "Kemi Adeyemi",
      patientMrn: "MRN-001236",
      ward: "ICU",
      bed: "ICU-05",
      alertType: "critical_vitals",
      severity: "critical",
      message: "Multiple critical vital signs detected",
      triggeredAt: "2025-08-29 14:15",
      acknowledgedBy: null,
      status: "active",
      details: {
        temperature: "39.1°C (Critical)",
        bloodPressure: "90/55 mmHg (Low)",
        oxygenSat: "88% (Low)"
      }
    },
    {
      id: 2,
      patientName: "Chioma Okoro",
      patientMrn: "MRN-001234",
      ward: "Medical Ward A",
      bed: "A01",
      alertType: "high_temperature",
      severity: "high",
      message: "Temperature above threshold (38.5°C)",
      triggeredAt: "2025-08-29 14:30",
      acknowledgedBy: null,
      status: "active",
      details: {
        temperature: "38.5°C",
        threshold: "38.0°C"
      }
    },
    {
      id: 3,
      patientName: "Ahmed Bello",
      patientMrn: "MRN-001235",
      ward: "Surgical Ward B",
      bed: "B08",
      alertType: "medication_due",
      severity: "medium",
      message: "Post-operative antibiotics due",
      triggeredAt: "2025-08-29 13:00",
      acknowledgedBy: "Nurse Grace Adebayo",
      status: "acknowledged",
      details: {
        medication: "Amoxicillin 250mg",
        scheduledTime: "13:00"
      }
    }
  ]);

  const getVitalStatus = (vital: string, value: number) => {
    const ranges = {
      temperature: { normal: [36.0, 37.5], high: [37.5, 38.5], critical: 38.5 },
      systolicBP: { low: 90, normal: [90, 140], high: [140, 160], critical: 160 },
      pulse: { low: 60, normal: [60, 100], high: [100, 120], critical: 120 },
      oxygenSat: { critical: 90, low: [90, 95], normal: [95, 100] }
    };

    if (vital === 'temperature') {
      if (value >= ranges.temperature.critical) return 'critical';
      if (value >= ranges.temperature.high[1]) return 'high';
      if (value >= ranges.temperature.normal[0] && value <= ranges.temperature.normal[1]) return 'normal';
      return 'low';
    }
    
    if (vital === 'systolicBP') {
      if (value >= ranges.systolicBP.critical) return 'critical';
      if (value >= ranges.systolicBP.high[0]) return 'high';
      if (value >= ranges.systolicBP.normal[0] && value <= ranges.systolicBP.normal[1]) return 'normal';
      return 'low';
    }
    
    if (vital === 'pulse') {
      if (value >= ranges.pulse.critical) return 'critical';
      if (value >= ranges.pulse.high[0]) return 'high';
      if (value >= ranges.pulse.normal[0] && value <= ranges.pulse.normal[1]) return 'normal';
      return 'low';
    }
    
    if (vital === 'oxygenSat') {
      if (value < ranges.oxygenSat.critical) return 'critical';
      if (value < ranges.oxygenSat.low[1]) return 'low';
      return 'normal';
    }
    
    return 'normal';
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      normal: 'outline',
      low: 'secondary',
      high: 'secondary',
      critical: 'destructive',
      active: 'destructive',
      acknowledged: 'secondary',
      resolved: 'outline'
    };
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'medium':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      default:
        return <AlertTriangle className="h-4 w-4 text-blue-500" />;
    }
  };

  const getTrendIcon = (current: number, previous: number) => {
    if (current > previous) return <TrendingUp className="h-3 w-3 text-red-500" />;
    if (current < previous) return <TrendingDown className="h-3 w-3 text-green-500" />;
    return <Minus className="h-3 w-3 text-gray-500" />;
  };

  const filteredVitals = vitalSigns.filter(vital => {
    const matchesSearch = vital.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vital.patientMrn.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesWard = filterWard === "all" || vital.ward.toLowerCase().includes(filterWard.toLowerCase());
    return matchesSearch && matchesWard;
  });

  const filteredAlerts = criticalAlerts.filter(alert => {
    const matchesSearch = alert.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.patientMrn.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesWard = filterWard === "all" || alert.ward.toLowerCase().includes(filterWard.toLowerCase());
    return matchesSearch && matchesWard;
  });

  const handleAcknowledgeAlert = (alertId: number) => {
    toast.success("Alert acknowledged");
  };

  const handleRecordVitals = () => {
    toast.success("Vital signs recorded successfully");
    setShowVitalsModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patient Monitoring</h1>
          <p className="text-gray-600">Track vital signs and critical alerts</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowVitalsModal(true)}>
            <Thermometer className="h-4 w-4 mr-2" />
            Record Vitals
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="card-red">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs">Require attention</p>
          </CardContent>
        </Card>
        <Card className="card-pink">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Patients</CardTitle>
            <Heart className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs">ICU monitoring</p>
          </CardContent>
        </Card>
        <Card className="card-amber">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Vitals Due</CardTitle>
            <Clock className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs">Next 2 hours</p>
          </CardContent>
        </Card>
        <Card className="card-emerald">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monitored Patients</CardTitle>
            <Activity className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs">Total active</p>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex bg-gray-100 rounded-lg p-1">
        <Button
          variant={activeView === 'alerts' ? 'default' : 'ghost'}
          onClick={() => setActiveView('alerts')}
          className="flex-1"
        >
          <AlertTriangle className="h-4 w-4 mr-2" />
          Critical Alerts
        </Button>
        <Button
          variant={activeView === 'vitals' ? 'default' : 'ghost'}
          onClick={() => setActiveView('vitals')}
          className="flex-1"
        >
          <Heart className="h-4 w-4 mr-2" />
          Vital Signs
        </Button>
        <Button
          variant={activeView === 'trends' ? 'default' : 'ghost'}
          onClick={() => setActiveView('trends')}
          className="flex-1"
        >
          <LineChart className="h-4 w-4 mr-2" />
          Trends & Charts
        </Button>
      </div>

      {/* Critical Alerts View */}
      {activeView === 'alerts' && (
        <div className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search patients..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={filterWard} onValueChange={setFilterWard}>
                  <SelectTrigger className="w-48">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Wards</SelectItem>
                    <SelectItem value="icu">ICU</SelectItem>
                    <SelectItem value="medical">Medical Ward</SelectItem>
                    <SelectItem value="surgical">Surgical Ward</SelectItem>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Alerts List */}
          <Card>
            <CardHeader>
              <CardTitle>Critical Alerts</CardTitle>
              <CardDescription>Patient alerts requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredAlerts.map((alert) => (
                  <div key={alert.id} className={`border rounded-lg p-4 ${
                    alert.severity === 'critical' ? 'border-red-300 bg-red-50' :
                    alert.severity === 'high' ? 'border-orange-300 bg-orange-50' :
                    'border-yellow-300 bg-yellow-50'
                  }`}>
                    <div className="flex justify-between items-start">
                      <div className="flex items-start gap-3">
                        {getSeverityIcon(alert.severity)}
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-medium">{alert.message}</h4>
                            <Badge variant={alert.severity === 'critical' ? 'destructive' : 'secondary'}>
                              {alert.severity}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-700 mb-1">
                            {alert.patientName} ({alert.patientMrn}) - {alert.ward} {alert.bed}
                          </p>
                          <p className="text-xs text-gray-600">
                            Triggered: {new Date(alert.triggeredAt).toLocaleString('en-NG')}
                          </p>
                          {alert.details && (
                            <div className="mt-2 text-xs">
                              {Object.entries(alert.details).map(([key, value]) => (
                                <div key={key} className="text-gray-600">
                                  <span className="font-medium">{key}:</span> {value}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        {getStatusBadge(alert.status)}
                        {alert.status === 'active' && (
                          <Button 
                            size="sm"
                            onClick={() => handleAcknowledgeAlert(alert.id)}
                          >
                            Acknowledge
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Vital Signs View */}
      {activeView === 'vitals' && (
        <div className="space-y-6">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search patients..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={filterWard} onValueChange={setFilterWard}>
                  <SelectTrigger className="w-48">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Wards</SelectItem>
                    <SelectItem value="icu">ICU</SelectItem>
                    <SelectItem value="medical">Medical Ward</SelectItem>
                    <SelectItem value="surgical">Surgical Ward</SelectItem>
                    <SelectItem value="cardiology">Cardiology</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Vitals Table */}
          <Card>
            <CardHeader>
              <CardTitle>Patient Vital Signs</CardTitle>
              <CardDescription>Latest vital signs measurements</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead>Temperature</TableHead>
                    <TableHead>Blood Pressure</TableHead>
                    <TableHead>Pulse</TableHead>
                    <TableHead>O2 Sat</TableHead>
                    <TableHead>Recorded</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredVitals.map((vital) => (
                    <TableRow key={vital.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{vital.patientName}</p>
                          <p className="text-sm text-gray-600">{vital.patientMrn}</p>
                          <p className="text-xs text-gray-500">{vital.ward} - {vital.bed}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Thermometer className="h-4 w-4" />
                          <span className={
                            getVitalStatus('temperature', vital.temperature) === 'critical' ? 'text-red-600 font-medium' :
                            getVitalStatus('temperature', vital.temperature) === 'high' ? 'text-orange-600' : ''
                          }>
                            {vital.temperature}°C
                          </span>
                          {getStatusBadge(getVitalStatus('temperature', vital.temperature))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Gauge className="h-4 w-4" />
                          <span className={
                            getVitalStatus('systolicBP', vital.systolicBP) === 'critical' ? 'text-red-600 font-medium' :
                            getVitalStatus('systolicBP', vital.systolicBP) === 'high' ? 'text-orange-600' : ''
                          }>
                            {vital.systolicBP}/{vital.diastolicBP}
                          </span>
                          {getStatusBadge(getVitalStatus('systolicBP', vital.systolicBP))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Heart className="h-4 w-4" />
                          <span className={
                            getVitalStatus('pulse', vital.pulse) === 'critical' ? 'text-red-600 font-medium' :
                            getVitalStatus('pulse', vital.pulse) === 'high' ? 'text-orange-600' : ''
                          }>
                            {vital.pulse} bpm
                          </span>
                          {getStatusBadge(getVitalStatus('pulse', vital.pulse))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Activity className="h-4 w-4" />
                          <span className={
                            getVitalStatus('oxygenSat', vital.oxygenSaturation) === 'critical' ? 'text-red-600 font-medium' :
                            getVitalStatus('oxygenSat', vital.oxygenSaturation) === 'low' ? 'text-orange-600' : ''
                          }>
                            {vital.oxygenSaturation}%
                          </span>
                          {getStatusBadge(getVitalStatus('oxygenSat', vital.oxygenSaturation))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{new Date(vital.recordedAt).toLocaleTimeString('en-NG')}</p>
                          <p className="text-xs text-gray-500">{vital.recordedBy}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setSelectedPatient(vital)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setShowVitalsModal(true)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Trends View */}
      {activeView === 'trends' && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Vital Signs Trends</CardTitle>
              <CardDescription>Combined vital signs monitoring with real-time trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-8">
                {trendsData.map((patient, index) => (
                  <div key={index} className="border rounded-lg p-6 bg-gradient-to-br from-white to-gray-50 dark:from-card dark:to-muted">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h4 className="font-medium">{patient.patientName}</h4>
                        <p className="text-sm text-muted-foreground">Combined Vital Signs Monitoring</p>
                      </div>
                      <div className="flex gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-red-500"></div>
                          <span>Temperature</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                          <span>Blood Pressure</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-green-500"></div>
                          <span>Pulse</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Combined Vitals Chart */}
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={patient.vitalsHistory} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                          <XAxis 
                            dataKey="time" 
                            stroke="#888888"
                            style={{ fontSize: '12px' }}
                          />
                          <YAxis 
                            yAxisId="left"
                            stroke="#888888"
                            style={{ fontSize: '12px' }}
                            label={{ value: 'Temp (°C) / Pulse (bpm)', angle: -90, position: 'insideLeft', style: { fontSize: '12px' } }}
                          />
                          <YAxis 
                            yAxisId="right"
                            orientation="right"
                            stroke="#888888"
                            style={{ fontSize: '12px' }}
                            label={{ value: 'Blood Pressure (mmHg)', angle: 90, position: 'insideRight', style: { fontSize: '12px' } }}
                          />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: 'rgba(255, 255, 255, 0.95)',
                              border: '1px solid #e0e0e0',
                              borderRadius: '8px',
                              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                            }}
                            formatter={(value: any, name: string) => {
                              if (name === 'temperature') return [value + '°C', 'Temperature'];
                              if (name === 'systolicBP') return [value + ' mmHg', 'Blood Pressure'];
                              if (name === 'pulse') return [value + ' bpm', 'Pulse'];
                              return [value, name];
                            }}
                          />
                          <Legend 
                            wrapperStyle={{ paddingTop: '20px' }}
                            formatter={(value) => {
                              if (value === 'temperature') return 'Temperature (°C)';
                              if (value === 'systolicBP') return 'Blood Pressure (mmHg)';
                              if (value === 'pulse') return 'Pulse (bpm)';
                              return value;
                            }}
                          />
                          
                          {/* Temperature Line */}
                          <Line 
                            yAxisId="left"
                            type="monotone" 
                            dataKey="temperature" 
                            stroke="#ef4444" 
                            strokeWidth={3}
                            dot={{ fill: '#ef4444', r: 6 }}
                            activeDot={{ r: 8 }}
                            name="temperature"
                          />
                          
                          {/* Blood Pressure Area */}
                          <Area
                            yAxisId="right"
                            type="monotone"
                            dataKey="systolicBP"
                            fill="rgba(59, 130, 246, 0.2)"
                            stroke="#3b82f6"
                            strokeWidth={3}
                            name="systolicBP"
                          />
                          
                          {/* Pulse Line */}
                          <Line 
                            yAxisId="left"
                            type="monotone" 
                            dataKey="pulse" 
                            stroke="#22c55e" 
                            strokeWidth={3}
                            dot={{ fill: '#22c55e', r: 6 }}
                            activeDot={{ r: 8 }}
                            strokeDasharray="5 5"
                            name="pulse"
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>

                    {/* Summary Statistics */}
                    <div className="grid grid-cols-3 gap-4 mt-6">
                      <div className="bg-red-50 dark:bg-red-950/20 p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <Thermometer className="h-4 w-4 text-red-600 dark:text-red-400" />
                          <span className="text-sm">Temperature</span>
                        </div>
                        <p className="font-medium">
                          {patient.vitalsHistory[patient.vitalsHistory.length - 1]?.temperature}°C
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Range: {Math.min(...patient.vitalsHistory.map(v => v.temperature))} - {Math.max(...patient.vitalsHistory.map(v => v.temperature))}°C
                        </p>
                      </div>
                      
                      <div className="bg-blue-50 dark:bg-blue-950/20 p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <Gauge className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                          <span className="text-sm">Blood Pressure</span>
                        </div>
                        <p className="font-medium">
                          {patient.vitalsHistory[patient.vitalsHistory.length - 1]?.systolicBP} mmHg
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Range: {Math.min(...patient.vitalsHistory.map(v => v.systolicBP))} - {Math.max(...patient.vitalsHistory.map(v => v.systolicBP))} mmHg
                        </p>
                      </div>
                      
                      <div className="bg-green-50 dark:bg-green-950/20 p-3 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <Heart className="h-4 w-4 text-green-600 dark:text-green-400" />
                          <span className="text-sm">Pulse</span>
                        </div>
                        <p className="font-medium">
                          {patient.vitalsHistory[patient.vitalsHistory.length - 1]?.pulse} bpm
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Range: {Math.min(...patient.vitalsHistory.map(v => v.pulse))} - {Math.max(...patient.vitalsHistory.map(v => v.pulse))} bpm
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Patient Detail Modal */}
      {selectedPatient && (
        <Dialog open={!!selectedPatient} onOpenChange={() => setSelectedPatient(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Patient Monitoring - {selectedPatient.patientName}</DialogTitle>
              <DialogDescription>Detailed vital signs and monitoring information</DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Patient Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Name:</span> {selectedPatient.patientName}</div>
                    <div><span className="font-medium">MRN:</span> {selectedPatient.patientMrn}</div>
                    <div><span className="font-medium">Location:</span> {selectedPatient.ward} - {selectedPatient.bed}</div>
                    <div><span className="font-medium">Recorded by:</span> {selectedPatient.recordedBy}</div>
                    <div><span className="font-medium">Time:</span> {new Date(selectedPatient.recordedAt).toLocaleString('en-NG')}</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Current Vital Signs</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Temperature:</span> 
                      <span className={getVitalStatus('temperature', selectedPatient.temperature) === 'critical' ? 'text-red-600 font-medium' : ''}>
                        {selectedPatient.temperature}°C
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Blood Pressure:</span> 
                      <span className={getVitalStatus('systolicBP', selectedPatient.systolicBP) === 'critical' ? 'text-red-600 font-medium' : ''}>
                        {selectedPatient.systolicBP}/{selectedPatient.diastolicBP} mmHg
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Pulse:</span> 
                      <span className={getVitalStatus('pulse', selectedPatient.pulse) === 'critical' ? 'text-red-600 font-medium' : ''}>
                        {selectedPatient.pulse} bpm
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Respiratory Rate:</span> 
                      <span>{selectedPatient.respiratoryRate} /min</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Oxygen Saturation:</span> 
                      <span className={getVitalStatus('oxygenSat', selectedPatient.oxygenSaturation) === 'critical' ? 'text-red-600 font-medium' : ''}>
                        {selectedPatient.oxygenSaturation}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {selectedPatient.alerts.length > 0 && (
                <div>
                  <h4 className="font-medium mb-3 text-red-600">Active Alerts</h4>
                  <div className="flex gap-2">
                    {selectedPatient.alerts.map((alert: string, index: number) => (
                      <Badge key={index} variant="destructive">{alert.replace('_', ' ')}</Badge>
                    ))}
                  </div>
                </div>
              )}
              
              <div>
                <h4 className="font-medium mb-3">Nursing Notes</h4>
                <p className="text-sm bg-gray-50 p-3 rounded">{selectedPatient.notes}</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Record Vitals Modal */}
      <Dialog open={showVitalsModal} onOpenChange={setShowVitalsModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Record Vital Signs</DialogTitle>
            <DialogDescription>Enter patient vital signs measurements</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Patient</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Search and select patient" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="patient1">Chioma Okoro (MRN-001234)</SelectItem>
                  <SelectItem value="patient2">Ahmed Bello (MRN-001235)</SelectItem>
                  <SelectItem value="patient3">Kemi Adeyemi (MRN-001236)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Temperature (°C)</Label>
                <Input type="number" step="0.1" placeholder="37.0" />
              </div>
              <div>
                <Label>Blood Pressure</Label>
                <Input placeholder="120/80" />
              </div>
              <div>
                <Label>Pulse (bpm)</Label>
                <Input type="number" placeholder="72" />
              </div>
              <div>
                <Label>Respiratory Rate (/min)</Label>
                <Input type="number" placeholder="16" />
              </div>
              <div>
                <Label>Oxygen Saturation (%)</Label>
                <Input type="number" placeholder="98" />
              </div>
              <div>
                <Label>Weight (kg)</Label>
                <Input type="number" placeholder="70" />
              </div>
            </div>
            <div>
              <Label>Clinical Notes</Label>
              <Textarea placeholder="Any observations or notes about the patient..." />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowVitalsModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleRecordVitals}>
                Record Vitals
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}