import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Badge } from "../../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../ui/table";
import { Activity, Plus, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { AddVitalsModal } from "../modals/AddVitalsModal";

interface LatestVitalsSectionProps {
  patientId: string;
  displayStyle: 'cards' | 'table';
}

export function LatestVitalsSection({ patientId, displayStyle }: LatestVitalsSectionProps) {
  const [showAddModal, setShowAddModal] = useState(false);

  // Mock latest vitals data
  const latestVitals = {
    recordedAt: "2025-10-05 09:30 AM",
    recordedBy: "Dr. Adewale Ogunleye",
    bloodPressure: {
      value: "128/82",
      status: "elevated" as const,
      trend: "up" as const
    },
    pulse: {
      value: 78,
      unit: "bpm",
      status: "normal" as const,
      trend: "stable" as const
    },
    temperature: {
      value: 37.2,
      unit: "°C",
      status: "normal" as const,
      trend: "stable" as const
    },
    respiratoryRate: {
      value: 16,
      unit: "breaths/min",
      status: "normal" as const,
      trend: "stable" as const
    },
    oxygenSaturation: {
      value: 98,
      unit: "%",
      status: "normal" as const,
      trend: "stable" as const
    },
    weight: {
      value: 72.5,
      unit: "kg",
      status: "normal" as const,
      trend: "down" as const
    },
    height: {
      value: 175,
      unit: "cm"
    },
    bmi: {
      value: 23.7,
      status: "normal" as const
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30';
      case 'elevated': return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-950/30';
      case 'high': return 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30';
      case 'low': return 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30';
      default: return 'text-muted-foreground';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-3 w-3 text-red-500" />;
      case 'down': return <TrendingDown className="h-3 w-3 text-blue-500" />;
      case 'stable': return <Minus className="h-3 w-3 text-gray-500" />;
      default: return null;
    }
  };

  if (displayStyle === 'table') {
    return (
      <>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-primary" />
              <CardTitle>Latest Vitals</CardTitle>
            </div>
            <Button size="sm" onClick={() => setShowAddModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add New Vitals
            </Button>
          </CardHeader>
          <CardContent>
            <div className="mb-4 text-sm text-muted-foreground">
              Recorded on {latestVitals.recordedAt} by {latestVitals.recordedBy}
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vital Sign</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Trend</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Blood Pressure</TableCell>
                  <TableCell>{latestVitals.bloodPressure.value} mmHg</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(latestVitals.bloodPressure.status)}>
                      {latestVitals.bloodPressure.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{getTrendIcon(latestVitals.bloodPressure.trend)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Pulse</TableCell>
                  <TableCell>{latestVitals.pulse.value} {latestVitals.pulse.unit}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(latestVitals.pulse.status)}>
                      {latestVitals.pulse.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{getTrendIcon(latestVitals.pulse.trend)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Temperature</TableCell>
                  <TableCell>{latestVitals.temperature.value} {latestVitals.temperature.unit}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(latestVitals.temperature.status)}>
                      {latestVitals.temperature.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{getTrendIcon(latestVitals.temperature.trend)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Respiratory Rate</TableCell>
                  <TableCell>{latestVitals.respiratoryRate.value} {latestVitals.respiratoryRate.unit}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(latestVitals.respiratoryRate.status)}>
                      {latestVitals.respiratoryRate.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{getTrendIcon(latestVitals.respiratoryRate.trend)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Oxygen Saturation</TableCell>
                  <TableCell>{latestVitals.oxygenSaturation.value}{latestVitals.oxygenSaturation.unit}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(latestVitals.oxygenSaturation.status)}>
                      {latestVitals.oxygenSaturation.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{getTrendIcon(latestVitals.oxygenSaturation.trend)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Weight</TableCell>
                  <TableCell>{latestVitals.weight.value} {latestVitals.weight.unit}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(latestVitals.weight.status)}>
                      {latestVitals.weight.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{getTrendIcon(latestVitals.weight.trend)}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Height</TableCell>
                  <TableCell>{latestVitals.height.value} {latestVitals.height.unit}</TableCell>
                  <TableCell>-</TableCell>
                  <TableCell>-</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">BMI</TableCell>
                  <TableCell>{latestVitals.bmi.value}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(latestVitals.bmi.status)}>
                      {latestVitals.bmi.status}
                    </Badge>
                  </TableCell>
                  <TableCell>-</TableCell>
                </TableRow>
              </TableBody>
            </Table>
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

  // Card Style
  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center space-x-2">
            <Activity className="h-5 w-5 text-primary" />
            <CardTitle>Latest Vitals</CardTitle>
          </div>
          <Button size="sm" onClick={() => setShowAddModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Add New Vitals
          </Button>
        </CardHeader>
        <CardContent>
          <div className="mb-6 text-sm text-muted-foreground">
            Recorded on {latestVitals.recordedAt} by {latestVitals.recordedBy}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Blood Pressure - Soft Red */}
            <div className="p-5 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 rounded-xl border border-red-200 dark:border-red-800 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-red-900 dark:text-red-100">Blood Pressure</span>
                <div className="bg-red-200 dark:bg-red-800/50 rounded-full p-1.5">
                  {getTrendIcon(latestVitals.bloodPressure.trend)}
                </div>
              </div>
              <p className="text-3xl font-bold text-red-700 dark:text-red-300 mb-1">{latestVitals.bloodPressure.value}</p>
              <p className="text-xs text-red-600 dark:text-red-400 mb-3">mmHg</p>
              <Badge variant="outline" className="bg-white/80 dark:bg-red-950/50 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300">
                {latestVitals.bloodPressure.status}
              </Badge>
            </div>

            {/* Pulse - Soft Pink */}
            <div className="p-5 bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-950/30 dark:to-pink-900/30 rounded-xl border border-pink-200 dark:border-pink-800 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-pink-900 dark:text-pink-100">Pulse</span>
                <div className="bg-pink-200 dark:bg-pink-800/50 rounded-full p-1.5">
                  {getTrendIcon(latestVitals.pulse.trend)}
                </div>
              </div>
              <p className="text-3xl font-bold text-pink-700 dark:text-pink-300 mb-1">{latestVitals.pulse.value}</p>
              <p className="text-xs text-pink-600 dark:text-pink-400 mb-3">{latestVitals.pulse.unit}</p>
              <Badge variant="outline" className="bg-white/80 dark:bg-pink-950/50 border-pink-300 dark:border-pink-700 text-pink-700 dark:text-pink-300">
                {latestVitals.pulse.status}
              </Badge>
            </div>

            {/* Temperature - Soft Orange */}
            <div className="p-5 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/30 dark:to-orange-900/30 rounded-xl border border-orange-200 dark:border-orange-800 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-orange-900 dark:text-orange-100">Temperature</span>
                <div className="bg-orange-200 dark:bg-orange-800/50 rounded-full p-1.5">
                  {getTrendIcon(latestVitals.temperature.trend)}
                </div>
              </div>
              <p className="text-3xl font-bold text-orange-700 dark:text-orange-300 mb-1">{latestVitals.temperature.value}</p>
              <p className="text-xs text-orange-600 dark:text-orange-400 mb-3">{latestVitals.temperature.unit}</p>
              <Badge variant="outline" className="bg-white/80 dark:bg-orange-950/50 border-orange-300 dark:border-orange-700 text-orange-700 dark:text-orange-300">
                {latestVitals.temperature.status}
              </Badge>
            </div>

            {/* Respiratory Rate - Soft Cyan */}
            <div className="p-5 bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-950/30 dark:to-cyan-900/30 rounded-xl border border-cyan-200 dark:border-cyan-800 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-cyan-900 dark:text-cyan-100">Respiratory Rate</span>
                <div className="bg-cyan-200 dark:bg-cyan-800/50 rounded-full p-1.5">
                  {getTrendIcon(latestVitals.respiratoryRate.trend)}
                </div>
              </div>
              <p className="text-3xl font-bold text-cyan-700 dark:text-cyan-300 mb-1">{latestVitals.respiratoryRate.value}</p>
              <p className="text-xs text-cyan-600 dark:text-cyan-400 mb-3">{latestVitals.respiratoryRate.unit}</p>
              <Badge variant="outline" className="bg-white/80 dark:bg-cyan-950/50 border-cyan-300 dark:border-cyan-700 text-cyan-700 dark:text-cyan-300">
                {latestVitals.respiratoryRate.status}
              </Badge>
            </div>

            {/* Oxygen Saturation - Soft Blue */}
            <div className="p-5 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 rounded-xl border border-blue-200 dark:border-blue-800 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-blue-900 dark:text-blue-100">O₂ Saturation</span>
                <div className="bg-blue-200 dark:bg-blue-800/50 rounded-full p-1.5">
                  {getTrendIcon(latestVitals.oxygenSaturation.trend)}
                </div>
              </div>
              <p className="text-3xl font-bold text-blue-700 dark:text-blue-300 mb-1">{latestVitals.oxygenSaturation.value}</p>
              <p className="text-xs text-blue-600 dark:text-blue-400 mb-3">{latestVitals.oxygenSaturation.unit}</p>
              <Badge variant="outline" className="bg-white/80 dark:bg-blue-950/50 border-blue-300 dark:border-blue-700 text-blue-700 dark:text-blue-300">
                {latestVitals.oxygenSaturation.status}
              </Badge>
            </div>

            {/* Weight - Soft Emerald */}
            <div className="p-5 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/30 rounded-xl border border-emerald-200 dark:border-emerald-800 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-emerald-900 dark:text-emerald-100">Weight</span>
                <div className="bg-emerald-200 dark:bg-emerald-800/50 rounded-full p-1.5">
                  {getTrendIcon(latestVitals.weight.trend)}
                </div>
              </div>
              <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-300 mb-1">{latestVitals.weight.value}</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 mb-3">{latestVitals.weight.unit}</p>
              <Badge variant="outline" className="bg-white/80 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300">
                {latestVitals.weight.status}
              </Badge>
            </div>

            {/* Height - Soft Violet */}
            <div className="p-5 bg-gradient-to-br from-violet-50 to-violet-100 dark:from-violet-950/30 dark:to-violet-900/30 rounded-xl border border-violet-200 dark:border-violet-800 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-violet-900 dark:text-violet-100">Height</span>
                <div className="bg-violet-200 dark:bg-violet-800/50 rounded-full p-1.5">
                  <Minus className="h-3 w-3 text-violet-600 dark:text-violet-400" />
                </div>
              </div>
              <p className="text-3xl font-bold text-violet-700 dark:text-violet-300 mb-1">{latestVitals.height.value}</p>
              <p className="text-xs text-violet-600 dark:text-violet-400 mb-3">{latestVitals.height.unit}</p>
              <Badge variant="outline" className="bg-white/80 dark:bg-violet-950/50 border-violet-300 dark:border-violet-700 text-violet-700 dark:text-violet-300">
                stable
              </Badge>
            </div>

            {/* BMI - Soft Indigo */}
            <div className="p-5 bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-950/30 dark:to-indigo-900/30 rounded-xl border border-indigo-200 dark:border-indigo-800 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-indigo-900 dark:text-indigo-100">BMI</span>
                <div className="bg-indigo-200 dark:bg-indigo-800/50 rounded-full p-1.5">
                  <Minus className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
                </div>
              </div>
              <p className="text-3xl font-bold text-indigo-700 dark:text-indigo-300 mb-1">{latestVitals.bmi.value}</p>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 mb-3">kg/m²</p>
              <Badge variant="outline" className="bg-white/80 dark:bg-indigo-950/50 border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300">
                {latestVitals.bmi.status}
              </Badge>
            </div>
          </div>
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