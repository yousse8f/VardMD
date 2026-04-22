import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../ui/collapsible";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { ChevronDown, ChevronUp, Plus, Heart, User, Calendar, Activity, Thermometer } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { AddVitalsModal } from "../modals/AddVitalsModal";

interface VitalRecord {
  id: string;
  bloodPressure: string;
  pulse: number;
  temperature: number;
  o2Saturation: number;
  weight?: number;
  height?: number;
  recordedBy: string;
  recordedDate: string;
  notes?: string;
}

interface VitalsSectionProps {
  patientId: string;
}

export function VitalsSection({ patientId }: VitalsSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [dateRange, setDateRange] = useState<'7days' | '30days' | '90days' | 'all'>('30days');

  // Mock data - in production from API
  const vitalRecords: VitalRecord[] = [
    {
      id: "VIT-001",
      bloodPressure: "128/82",
      pulse: 72,
      temperature: 36.8,
      o2Saturation: 98,
      weight: 78.5,
      height: 175,
      recordedBy: "Nurse Fatima Bello",
      recordedDate: "2025-09-15",
      notes: "Patient resting. Normal vitals."
    },
    {
      id: "VIT-002",
      bloodPressure: "132/85",
      pulse: 78,
      temperature: 36.7,
      o2Saturation: 97,
      weight: 78.3,
      recordedBy: "Nurse Fatima Bello",
      recordedDate: "2025-09-10",
      notes: "Slightly elevated BP. Continue monitoring."
    },
    {
      id: "VIT-003",
      bloodPressure: "145/95",
      pulse: 105,
      temperature: 37.2,
      o2Saturation: 94,
      recordedBy: "Dr. Emeka Okafor",
      recordedDate: "2025-09-10",
      notes: "Emergency visit - allergic reaction. Vitals after epinephrine administration."
    },
    {
      id: "VIT-004",
      bloodPressure: "130/84",
      pulse: 75,
      temperature: 36.6,
      o2Saturation: 98,
      weight: 78.1,
      recordedBy: "Nurse Chiamaka Nwosu",
      recordedDate: "2025-08-20",
    },
    {
      id: "VIT-005",
      bloodPressure: "125/80",
      pulse: 68,
      temperature: 36.5,
      o2Saturation: 99,
      weight: 78.0,
      recordedBy: "Dr. Tunde Bakare",
      recordedDate: "2025-07-15",
      notes: "Post-surgical vitals. Stable."
    }
  ];

  // Prepare chart data
  const getChartData = () => {
    const now = new Date();
    const filteredRecords = vitalRecords.filter(record => {
      const recordDate = new Date(record.recordedDate);
      const diffDays = Math.floor((now.getTime() - recordDate.getTime()) / (1000 * 60 * 60 * 24));
      
      switch(dateRange) {
        case '7days':
          return diffDays <= 7;
        case '30days':
          return diffDays <= 30;
        case '90days':
          return diffDays <= 90;
        default:
          return true;
      }
    });

    return filteredRecords.reverse().map(record => {
      const [systolic, diastolic] = record.bloodPressure.split('/').map(Number);
      return {
        date: new Date(record.recordedDate).toLocaleDateString('en-NG', { month: 'short', day: 'numeric' }),
        systolic,
        diastolic,
        pulse: record.pulse,
        temperature: record.temperature,
        o2Saturation: record.o2Saturation
      };
    });
  };

  // Show last 3 when collapsed
  const displayedVitals = isExpanded ? vitalRecords : vitalRecords.slice(0, 3);

  return (
    <>
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Heart className="h-5 w-5 text-red-500" />
              <CardTitle>Vitals</CardTitle>
              <Badge variant="outline">{vitalRecords.length} total</Badge>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={() => setShowAddModal(true)} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Record Vitals
              </Button>
              <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
                <CollapsibleTrigger asChild>
                  <Button variant="ghost" size="sm">
                    {isExpanded ? (
                      <>
                        <ChevronUp className="h-4 w-4 mr-2" />
                        Collapse
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4 mr-2" />
                        Expand All
                      </>
                    )}
                  </Button>
                </CollapsibleTrigger>
              </Collapsible>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="list" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="list">List View</TabsTrigger>
              <TabsTrigger value="chart">Graphical View</TabsTrigger>
            </TabsList>

            {/* List View */}
            <TabsContent value="list" className="space-y-3">
              {vitalRecords.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Heart className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No vitals recorded</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {displayedVitals.map((vital) => (
                    <div
                      key={vital.id}
                      className="border border-border rounded-xl p-5 hover:shadow-md transition-all bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-950"
                    >
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                        {/* Blood Pressure - Soft Red */}
                        <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 border border-red-200 dark:border-red-800 rounded-lg p-3 shadow-sm">
                          <div className="flex items-center space-x-1 mb-2">
                            <Activity className="h-4 w-4 text-red-600 dark:text-red-400" />
                            <span className="text-xs font-semibold text-red-900 dark:text-red-100">BP</span>
                          </div>
                          <p className="text-xl font-bold text-red-700 dark:text-red-300">{vital.bloodPressure}</p>
                          <span className="text-xs text-red-600 dark:text-red-400">mmHg</span>
                        </div>
                        
                        {/* Pulse - Soft Pink */}
                        <div className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-950/30 dark:to-pink-900/30 border border-pink-200 dark:border-pink-800 rounded-lg p-3 shadow-sm">
                          <div className="flex items-center space-x-1 mb-2">
                            <Heart className="h-4 w-4 text-pink-600 dark:text-pink-400" />
                            <span className="text-xs font-semibold text-pink-900 dark:text-pink-100">Pulse</span>
                          </div>
                          <p className="text-xl font-bold text-pink-700 dark:text-pink-300">{vital.pulse}</p>
                          <span className="text-xs text-pink-600 dark:text-pink-400">bpm</span>
                        </div>
                        
                        {/* Temperature - Soft Orange */}
                        <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30 border border-orange-200 dark:border-orange-800 rounded-lg p-3 shadow-sm">
                          <div className="flex items-center space-x-1 mb-2">
                            <Thermometer className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                            <span className="text-xs font-semibold text-orange-900 dark:text-orange-100">Temp</span>
                          </div>
                          <p className="text-xl font-bold text-orange-700 dark:text-orange-300">{vital.temperature}</p>
                          <span className="text-xs text-orange-600 dark:text-orange-400">°C</span>
                        </div>
                        
                        {/* O2 Saturation - Soft Blue */}
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg p-3 shadow-sm">
                          <div className="flex items-center space-x-1 mb-2">
                            <Activity className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                            <span className="text-xs font-semibold text-blue-900 dark:text-blue-100">O2 Sat</span>
                          </div>
                          <p className="text-xl font-bold text-blue-700 dark:text-blue-300">{vital.o2Saturation}</p>
                          <span className="text-xs text-blue-600 dark:text-blue-400">%</span>
                        </div>
                      </div>

                      {vital.notes && (
                        <p className="text-sm bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-3 mb-3 text-amber-900 dark:text-amber-100">
                          <span className="font-semibold">Note: </span>{vital.notes}
                        </p>
                      )}

                      <div className="flex items-center space-x-4 text-xs text-muted-foreground pt-3 border-t border-border">
                        <span className="flex items-center">
                          <User className="h-3 w-3 mr-1" />
                          {vital.recordedBy}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          {new Date(vital.recordedDate).toLocaleDateString('en-NG', { 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>
                    </div>
                  ))}

                  {!isExpanded && vitalRecords.length > 3 && (
                    <p className="text-sm text-muted-foreground text-center py-2">
                      Showing 3 of {vitalRecords.length} vital records. Click "Expand All" to see more.
                    </p>
                  )}
                </div>
              )}
            </TabsContent>

            {/* Graphical View */}
            <TabsContent value="chart" className="space-y-4">
              {/* Date Range Selector */}
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Vitals Trend</h3>
                <Select value={dateRange} onValueChange={(v) => setDateRange(v as any)}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="7days">Last 7 Days</SelectItem>
                    <SelectItem value="30days">Last 30 Days</SelectItem>
                    <SelectItem value="90days">Last 90 Days</SelectItem>
                    <SelectItem value="all">All Time</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Blood Pressure Chart */}
              <div>
                <h4 className="text-sm font-medium mb-3">Blood Pressure Trend</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={getChartData()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="date" 
                      stroke="var(--color-muted-foreground)"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis 
                      stroke="var(--color-muted-foreground)"
                      style={{ fontSize: '12px' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--color-card)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '6px'
                      }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="systolic" 
                      stroke="#ef4444" 
                      strokeWidth={2}
                      name="Systolic"
                      dot={{ fill: '#ef4444' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="diastolic" 
                      stroke="#f97316" 
                      strokeWidth={2}
                      name="Diastolic"
                      dot={{ fill: '#f97316' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Pulse Chart */}
              <div>
                <h4 className="text-sm font-medium mb-3">Pulse Rate Trend</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={getChartData()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="date" 
                      stroke="var(--color-muted-foreground)"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis 
                      stroke="var(--color-muted-foreground)"
                      style={{ fontSize: '12px' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--color-card)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '6px'
                      }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="pulse" 
                      stroke="#ec4899" 
                      strokeWidth={2}
                      name="Pulse (bpm)"
                      dot={{ fill: '#ec4899' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Temperature Chart */}
              <div>
                <h4 className="text-sm font-medium mb-3">Temperature Trend</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={getChartData()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="date" 
                      stroke="var(--color-muted-foreground)"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis 
                      domain={[35, 40]}
                      stroke="var(--color-muted-foreground)"
                      style={{ fontSize: '12px' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--color-card)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '6px'
                      }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="temperature" 
                      stroke="#f97316" 
                      strokeWidth={2}
                      name="Temperature (°C)"
                      dot={{ fill: '#f97316' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* O2 Saturation Chart */}
              <div>
                <h4 className="text-sm font-medium mb-3">Oxygen Saturation Trend</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={getChartData()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis 
                      dataKey="date" 
                      stroke="var(--color-muted-foreground)"
                      style={{ fontSize: '12px' }}
                    />
                    <YAxis 
                      domain={[90, 100]}
                      stroke="var(--color-muted-foreground)"
                      style={{ fontSize: '12px' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--color-card)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '6px'
                      }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="o2Saturation" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      name="O2 Saturation (%)"
                      dot={{ fill: '#3b82f6' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <AddVitalsModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        patientId={patientId}
      />
    </>
  );
}