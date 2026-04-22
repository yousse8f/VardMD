/**
 * CriticalResultsSystem.tsx
 * 
 * Comprehensive integration component that demonstrates the complete
 * lab result flagging and critical alert workflow for VardMD.
 * 
 * This component serves as:
 * 1. A demonstration of how all flagging components work together
 * 2. A testing interface for the complete workflow
 * 3. A reference implementation for developers
 */

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Alert, AlertDescription } from "../ui/alert";
import {
  FlaskConical,
  Bell,
  Settings,
  Eye,
  TrendingUp,
  Activity,
  AlertTriangle,
  CheckCircle,
  Info
} from "lucide-react";
import { AIResultFlagging, type FlagType } from "./AIResultFlaggingSystem";
import { CriticalAlertNotificationSystem } from "./CriticalAlertNotificationSystem";
import { CriticalResultViewer } from "./CriticalResultViewer";
import { LabResultFlagConfiguration } from "../settings/LabResultFlagConfiguration";

interface CriticalResultsSystemProps {
  userRole: "doctor" | "nurse" | "lab_tech" | "admin";
  userId: string;
  userName: string;
}

export function CriticalResultsSystem({ userRole, userId, userName }: CriticalResultsSystemProps) {
  const [activeView, setActiveView] = useState<"demo" | "alerts" | "results" | "config">("demo");
  const [demoTestValue, setDemoTestValue] = useState<number>(6.8);

  // Demo patient data
  const demoPatient = {
    name: "Adaeze Nwosu",
    mrn: "MRN-234567",
    age: 45,
    gender: "female" as const,
    history: ["Type 2 Diabetes", "Hypertension", "Chronic Kidney Disease Stage 3"]
  };

  const handleDemoFlagChange = (flag: FlagType, source: "ai" | "human" | "both", reason: string) => {
    console.log("Demo flag changed:", { flag, source, reason });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <div className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg">
              <FlaskConical className="h-8 w-8 text-primary" />
            </div>
            VardMD Critical Results System
          </h1>
          <p className="text-muted-foreground mt-1">
            AI-Powered Lab Result Flagging & Critical Alert Management
          </p>
        </div>
        <Badge variant="outline" className="text-sm">
          <Activity className="h-3 w-3 mr-1" />
          System Active
        </Badge>
      </div>

      {/* System Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30 border-blue-200 dark:border-blue-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <FlaskConical className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              AI Detection
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">94%</p>
            <p className="text-xs text-muted-foreground">Accuracy Rate</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 border-red-200 dark:border-red-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Bell className="h-4 w-4 text-red-600 dark:text-red-400" />
              Critical Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">3</p>
            <p className="text-xs text-muted-foreground">Pending Review</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30 border-green-200 dark:border-green-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
              Response Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">12m</p>
            <p className="text-xs text-muted-foreground">Avg. Acknowledgment</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/30 border-purple-200 dark:border-purple-800">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              Compliance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">100%</p>
            <p className="text-xs text-muted-foreground">Within 30 Minutes</p>
          </CardContent>
        </Card>
      </div>

      {/* Feature Overview */}
      <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/5 dark:to-primary/10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5 text-primary" />
            System Features
          </CardTitle>
          <CardDescription>
            Complete AI-powered lab result flagging and critical alert management
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">🤖 AI Detection Engine</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• 30+ Nigerian-specific test ranges</li>
                <li>• 85-98% confidence scoring</li>
                <li>• Context-aware analysis (age, gender, history)</li>
                <li>• Real-time flag suggestions</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">🔔 Multi-Channel Alerts</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Dashboard visual alerts (blinking bell)</li>
                <li>• Audible beep notifications</li>
                <li>• Email & SMS notifications</li>
                <li>• Push notifications to mobile</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">✅ Acknowledgment Workflow</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Mandatory clinical notes</li>
                <li>• Timestamp tracking</li>
                <li>• 30-minute compliance window</li>
                <li>• Complete audit trail</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">⚙️ Admin Configuration</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Custom threshold management</li>
                <li>• AI sensitivity adjustment</li>
                <li>• Notification rule builder</li>
                <li>• Age & gender-specific ranges</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Tabs */}
      <Tabs value={activeView} onValueChange={(v) => setActiveView(v as any)} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="demo" className="flex items-center gap-2">
            <FlaskConical className="h-4 w-4" />
            AI Demo
          </TabsTrigger>
          <TabsTrigger value="alerts" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Alert System
            <Badge variant="destructive" className="ml-1">3</Badge>
          </TabsTrigger>
          <TabsTrigger value="results" className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Results Viewer
          </TabsTrigger>
          <TabsTrigger value="config" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Configuration
          </TabsTrigger>
        </TabsList>

        {/* AI Demo Tab */}
        <TabsContent value="demo" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FlaskConical className="h-5 w-5 text-primary" />
                AI Result Flagging Demo
              </CardTitle>
              <CardDescription>
                Try the AI-powered result flagging system with live patient context analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Demo Patient Info */}
              <Alert className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/20">
                <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <AlertDescription>
                  <p className="font-semibold text-blue-900 dark:text-blue-200 mb-2">Demo Patient Profile</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div>
                      <span className="text-muted-foreground">Name:</span>
                      <p className="font-medium">{demoPatient.name}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">MRN:</span>
                      <p className="font-medium">{demoPatient.mrn}</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Age:</span>
                      <p className="font-medium">{demoPatient.age} years</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Gender:</span>
                      <p className="font-medium capitalize">{demoPatient.gender}</p>
                    </div>
                  </div>
                  <div className="mt-3">
                    <span className="text-muted-foreground text-sm">Medical History:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {demoPatient.history.map((condition, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {condition}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </AlertDescription>
              </Alert>

              {/* Interactive Demo */}
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Adjust Potassium Value: <span className="text-primary">{demoTestValue} mmol/L</span>
                  </label>
                  <input
                    type="range"
                    min="2.0"
                    max="8.0"
                    step="0.1"
                    value={demoTestValue}
                    onChange={(e) => setDemoTestValue(parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>2.0 (Critical Low)</span>
                    <span>3.5-5.1 (Normal)</span>
                    <span>8.0 (Critical High)</span>
                  </div>
                </div>

                <Separator />

                {/* AI Flagging Component */}
                <AIResultFlagging
                  testName="Potassium"
                  value={demoTestValue}
                  unit="mmol/L"
                  referenceRange="3.5-5.1"
                  patientAge={demoPatient.age}
                  patientGender={demoPatient.gender}
                  patientHistory={demoPatient.history}
                  onFlagChange={handleDemoFlagChange}
                />
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDemoTestValue(4.3)}
                >
                  Normal (4.3)
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDemoTestValue(5.8)}
                >
                  Abnormal (5.8)
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDemoTestValue(6.8)}
                  className="border-red-300 text-red-600 hover:bg-red-50"
                >
                  Critical High (6.8)
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDemoTestValue(2.2)}
                  className="border-red-300 text-red-600 hover:bg-red-50"
                >
                  Critical Low (2.2)
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Usage Guide */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">How It Works</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg">
                    <span className="text-xl">1️⃣</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Lab Tech Enters Result</h4>
                    <p className="text-sm text-muted-foreground">
                      Lab technician enters the test value and clicks "AI Flag" button
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg">
                    <span className="text-xl">2️⃣</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">AI Analyzes Context</h4>
                    <p className="text-sm text-muted-foreground">
                      AI considers test value, patient age, gender, medical history, and Nigerian reference ranges
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg">
                    <span className="text-xl">3️⃣</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Flag Suggested with Reason</h4>
                    <p className="text-sm text-muted-foreground">
                      System displays suggested flag (Normal/Abnormal/Critical) with confidence score and detailed reasoning
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 dark:bg-primary/20 rounded-lg">
                    <span className="text-xl">4️⃣</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold">Tech Reviews & Confirms</h4>
                    <p className="text-sm text-muted-foreground">
                      Lab tech can accept AI suggestion or manually override the flag if needed
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                    <span className="text-xl">🚨</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-red-600 dark:text-red-400">Critical Alert Triggered</h4>
                    <p className="text-sm text-muted-foreground">
                      If result is flagged as Critical, immediate multi-channel alerts are sent to ordering physician, department head, and relevant specialists
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Alert System Tab */}
        <TabsContent value="alerts" className="space-y-6">
          <CriticalAlertNotificationSystem
            userRole={userRole === "admin" ? "admin" : userRole}
            userId={userId}
            userName={userName}
          />
        </TabsContent>

        {/* Results Viewer Tab */}
        <TabsContent value="results" className="space-y-6">
          <CriticalResultViewer
            userRole={userRole === "doctor" || userRole === "nurse" ? userRole : "doctor"}
          />
        </TabsContent>

        {/* Configuration Tab */}
        <TabsContent value="config" className="space-y-6">
          {userRole === "admin" ? (
            <LabResultFlagConfiguration />
          ) : (
            <Card className="p-12 text-center">
              <AlertTriangle className="h-16 w-16 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Admin Access Required</h3>
              <p className="text-muted-foreground">
                Configuration settings are only accessible to EMR Administrators.
              </p>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Footer Info */}
      <Alert className="border-primary/20">
        <Info className="h-4 w-4 text-primary" />
        <AlertDescription>
          <p className="font-semibold mb-1">Nigerian Healthcare Compliance</p>
          <p className="text-sm text-muted-foreground">
            This system is designed to meet Nigerian healthcare regulations, including the 30-minute 
            critical result acknowledgment requirement. All actions are logged in the audit trail 
            for regulatory compliance and quality assurance.
          </p>
        </AlertDescription>
      </Alert>
    </div>
  );
}

export default CriticalResultsSystem;
