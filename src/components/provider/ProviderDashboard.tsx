import React from "react";
import { useState, useEffect } from "react";
import moment from "moment-timezone";
import { useIsMobile } from "../ui/use-mobile";
import { ErrorBoundary } from "../ErrorBoundary";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "../ui/sheet";
import { VisuallyHidden } from "../ui/visually-hidden";
import { Separator } from "../ui/separator";
import { VardMDLogo, HospitalLogo } from "../VardMDLogo";
import { DarkModeToggle } from "../DarkModeToggle";
import {
  Home,
  Calendar,
  Users,
  Activity,
  FileText,
  MessageSquare,
  Clock,
  AlertCircle,
  Stethoscope,
  Pill,
  TestTube,
  UserCheck,
  PhoneCall,
  Video,
  Plus,
  Search,
  Settings,
  Menu,
  LogOut,
  Bell,
  Building2
} from "lucide-react";
import { Worklist } from "./Worklist";
import { ConsultationRoom } from "./ConsultationRoom";
import { OrdersAndReferrals } from "./OrdersAndReferrals";
import { NotesAndCloseout } from "./NotesAndCloseout";
import { FollowupScheduling } from "./FollowupScheduling";
import { ProviderSettings } from "./ProviderSettings";
import { ConsultationInitiation } from "./ConsultationInitiation";
import { CaregiverDailyLog } from "./CaregiverDailyLog";
import PatientChats from "./PatientChats";
import { useAuth } from "../auth/AuthProvider";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { apiRequest } from "../../lib/api/client";

type ProviderSection = 'dashboard' | 'worklist' | 'consultation' | 'orders' | 'notes' | 'caregiver-reports' | 'patient-chats' | 'settings';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'worklist', label: 'Worklist', icon: Users },
  { id: 'consultation', label: 'Consultation Room', icon: Video },
  { id: 'orders', label: 'Orders & Referrals', icon: TestTube },
  { id: 'notes', label: 'Notes & Close-out', icon: FileText },
  { id: 'patient-chats', label: 'Patient Chats', icon: MessageSquare },
  { id: 'caregiver-reports', label: 'Caregiver Reports', icon: UserCheck },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function ProviderDashboard() {
  const [currentSection, setCurrentSection] = useState<ProviderSection>('dashboard');
  const [selectedConsultationId, setSelectedConsultationId] = useState<string | null>(null);
  const [selectedPatientUserId, setSelectedPatientUserId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewConsultationModal, setShowNewConsultationModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const { signOut, user, updateProfile } = useAuth();
  const [kpis, setKpis] = useState<any>({});
  const [recentActivityData, setRecentActivityData] = useState<any>({
    recentConsultations: [],
    recentFollowUps: [],
    recentPrescriptionRefills: [],
    recentLabResults: []
  });

  // Helper function to get display name
  const getDisplayName = () => {
    if (user?.fullName) return user.fullName;
    // Fallback: try to construct from firstName and lastName if available
    if ((user as any)?.firstName && (user as any)?.lastName) {
      return `${(user as any).firstName} ${(user as any).lastName}`.trim();
    }
    return "Dr. Provider";
  };

  // Helper function to get initials for avatar fallback
  const getInitials = () => {
    const name = getDisplayName();
    if (name && name !== "Dr. Provider") {
      return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }
    return 'DR';
  };

  // Fetch provider profile data to ensure name and profile picture are available
  useEffect(() => {
    const fetchProviderProfile = async () => {
      if (!user?.id) return;

      try {
        // Try to fetch provider profile from healthcare-provider endpoint
        let providerProfile: any = null;
        try {
          providerProfile = await apiRequest<any>("/healthcare-provider/me");
        } catch (err) {
          console.log("Provider endpoint not available, trying alternatives...");
        }
        
        if (providerProfile) {
          // Extract user data from provider profile - handle different response structures
          const providerUser: any = providerProfile.user || providerProfile.data?.user || providerProfile;
          const fullName = providerUser.fullName || 
            (providerUser.firstName && providerUser.lastName 
              ? `${providerUser.firstName} ${providerUser.lastName}`.trim()
              : null);
          let profilePicture = providerUser.profilePicture || providerUser.avatar || null;
          
          // Ensure profile picture is a full URL if it's a relative path
          if (profilePicture && !profilePicture.startsWith('http')) {
            // If it's a relative path, it's likely already a full URL from Cloudinary
            // But if it starts with /, prepend API base URL
            if (profilePicture.startsWith('/')) {
              const { API_BASE_URL } = await import('../../lib/api/config');
              profilePicture = `${API_BASE_URL.replace('/api/v1', '')}${profilePicture}`;
            }
          }

          // Update user profile if we have new data
          if (fullName || profilePicture) {
            const updates: any = {};
            if (fullName && (!user.fullName || fullName !== user.fullName)) {
              updates.fullName = fullName;
            }
            if (profilePicture && (!user.profilePicture || profilePicture !== user.profilePicture)) {
              updates.profilePicture = profilePicture;
            }
            
            if (Object.keys(updates).length > 0) {
              console.log('Updating provider profile:', updates);
              await updateProfile(updates);
            }
          }
        } else {
          // Fallback: try /auth/me endpoint
          try {
            const currentUser = await apiRequest<any>("/auth/me");
            const userData = currentUser.data || currentUser;
            const fullName = userData.fullName || 
              (userData.firstName && userData.lastName 
                ? `${userData.firstName} ${userData.lastName}`.trim()
                : null);
            let profilePicture = userData.profilePicture || userData.avatar || null;
            
            // Ensure profile picture is a full URL if it's a relative path
            if (profilePicture && !profilePicture.startsWith('http') && profilePicture.startsWith('/')) {
              const { API_BASE_URL } = await import('../../lib/api/config');
              profilePicture = `${API_BASE_URL.replace('/api/v1', '')}${profilePicture}`;
            }

            if (fullName || profilePicture) {
              const updates: any = {};
              if (fullName && (!user.fullName || fullName !== user.fullName)) {
                updates.fullName = fullName;
              }
              if (profilePicture && (!user.profilePicture || profilePicture !== user.profilePicture)) {
                updates.profilePicture = profilePicture;
              }
              
              if (Object.keys(updates).length > 0) {
                console.log('Updating user profile from /auth/me:', updates);
                await updateProfile(updates);
              }
            }
          } catch (authError) {
            console.error("Failed to fetch user profile:", authError);
          }
        }
      } catch (error) {
        console.error("Failed to fetch provider profile:", error);
      }
    };

    fetchProviderProfile();
  }, [user?.id, user?.fullName, user?.profilePicture, updateProfile]);

  useEffect(() => {
    Promise.all([
      apiRequest("/healthcare-provider/kpis-count"),
      apiRequest("/healthcare-provider/recent-activity")
    ])
      .then(([kpisResp, activityResp]: any[]) => {
        setKpis(kpisResp);
        
        // Handle both array format (current backend) and object format (expected)
        if (Array.isArray(activityResp)) {
          // Backend returns a flat array, map it to expected structure
          setRecentActivityData({
            recentConsultations: activityResp,
            recentFollowUps: [],
            recentPrescriptionRefills: [],
            recentLabResults: []
          });
        } else {
          // Already in expected format
          setRecentActivityData(activityResp);
        }
      })
      .catch((err: any) => {
        console.error("API Error:", err);
      });
  }, []);


  // Mock tenant data
  const mockTenant = {
    name: "HealthFirst Clinic",
    location: "Lekki Phase 1, Lagos",
    status: "active"
  };

  // Mock data for the dashboard overview
 const todayStats = {
  totalConsultations: kpis?.todaysConsultations?.consultations?.length ?? 0,
  completedConsultations: kpis?.completedConsultations?.consultations?.length ?? 0,
  pendingConsultations: kpis?.pendingConsultations?.consultations?.length ?? 0,
  followupsDue: kpis?.weeklyFollowUps?.followups?.length ?? 0,
  pendingLabResults: 6,
  prescriptionRefills: 5,
};


  // Combine all recent activities and sort by time
  const combineRecentActivities = () => {
    const activities: any[] = [];
    
    // Add consultations
    recentActivityData.recentConsultations?.forEach((item: any, index: number) => {
      const timestamp = item.time || item.timestamp || item.createdAt || item.updatedAt;
      activities.push({
        id: `consultation-${index}`,
        type: "consultation",
        patient: item.title || item.patient || "Unknown",
        action: item.description || item.action || "Consultation",
        time: timestamp ? moment(timestamp).fromNow() : "Just now",
        timestamp: timestamp || new Date().toISOString(), // Fallback to now if no timestamp
        priority: item.meetingStatus === "completed" ? "normal" : "urgent"
      });
    });

    // Add followups
    recentActivityData.recentFollowUps?.forEach((item: any, index: number) => {
      const timestamp = item.time || item.timestamp || item.createdAt || item.updatedAt;
      activities.push({
        id: `followup-${index}`,
        type: "followup",
        patient: item.title || item.patient || "Unknown",
        action: item.description || item.action || "Follow-up",
        time: timestamp ? moment(timestamp).fromNow() : "Just now",
        timestamp: timestamp || new Date().toISOString(),
        priority: item.meetingStatus === "pending" ? "urgent" : "normal"
      });
    });

    // Add prescription refills
    recentActivityData.recentPrescriptionRefills?.forEach((item: any, index: number) => {
      const timestamp = item.time || item.timestamp || item.createdAt || item.updatedAt;
      activities.push({
        id: `prescription-${index}`,
        type: "prescription",
        patient: item.title || item.patient || "Unknown",
        action: item.description || item.action || "Prescription refill",
        time: timestamp ? moment(timestamp).fromNow() : "Just now",
        timestamp: timestamp || new Date().toISOString(),
        priority: "normal"
      });
    });

    // Add lab results
    recentActivityData.recentLabResults?.forEach((item: any, index: number) => {
      const timestamp = item.time || item.timestamp || item.createdAt || item.updatedAt;
      activities.push({
        id: `lab-${index}`,
        type: "lab_result",
        patient: item.title || item.patient || "Unknown",
        action: item.description || item.action || "Lab result",
        time: timestamp ? moment(timestamp).fromNow() : "Just now",
        timestamp: timestamp || new Date().toISOString(),
        priority: item.meetingStatus === "abnormal" ? "urgent" : "normal"
      });
    });

    // Sort by timestamp (most recent first) and take top 10
    return activities
      .sort((a: any, b: any) => {
        const timeA = moment(a.timestamp).valueOf();
        const timeB = moment(b.timestamp).valueOf();
        return timeB - timeA; // Descending order
      })
      .slice(0, 10);
  };

  const recentActivity = combineRecentActivities();

  const upcomingConsultations = kpis?.todaysConsultations?.consultations ?? [];


  const handleStartConsultation = (consultationId: string, patientUserId?: string) => {
    setSelectedConsultationId(consultationId);
    setSelectedPatientUserId(patientUserId || null);
    setCurrentSection("consultation");
  };

  const handleNewConsultationStart = (consultationData: any) => {
    // Handle the new consultation with the selected role and patient
    console.log('New consultation started:', consultationData);
    setSelectedConsultationId(`new_${Date.now()}`);
    setCurrentSection("consultation");
  };

  const handleNewConsultationClick = () => {
    // Direct to worklist instead of opening modal
    setCurrentSection("worklist");
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "consultation": return <Stethoscope className="w-4 h-4" />;
      case "lab_result": return <TestTube className="w-4 h-4" />;
      case "prescription": return <Pill className="w-4 h-4" />;
      case "followup": return <Calendar className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const renderContent = () => {
    switch (currentSection) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Quick Stats - Enhanced with Vibrant Colors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <Card className="border-l-4 border-l-blue-500 bg-gradient-to-br from-blue-50/80 to-blue-100/50 dark:from-blue-950/30 dark:to-blue-900/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-blue-700 dark:text-blue-300 mb-1">Today's Consultations</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-blue-900 dark:text-blue-100">{todayStats.totalConsultations}</p>
                      <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{todayStats.completedConsultations} completed, {todayStats.pendingConsultations} pending</p>
                    </div>
                    <div className="bg-blue-500 dark:bg-blue-600 rounded-full p-2 sm:p-3 flex-shrink-0 shadow-md">
                      <Stethoscope className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-amber-500 bg-gradient-to-br from-amber-50/80 to-amber-100/50 dark:from-amber-950/30 dark:to-amber-900/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-amber-700 dark:text-amber-300 mb-1">Pending Lab Results</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-amber-900 dark:text-amber-100">{todayStats.pendingLabResults}</p>
                      <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">Awaiting review</p>
                    </div>
                    <div className="bg-amber-500 dark:bg-amber-600 rounded-full p-2 sm:p-3 flex-shrink-0 shadow-md">
                      <TestTube className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-purple-500 bg-gradient-to-br from-purple-50/80 to-purple-100/50 dark:from-purple-950/30 dark:to-purple-900/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-purple-700 dark:text-purple-300 mb-1">Follow-ups Due</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-purple-900 dark:text-purple-100">{todayStats.followupsDue}</p>
                      <p className="text-xs font-semibold text-purple-600 dark:text-purple-400">This week</p>
                    </div>
                    <div className="bg-purple-500 dark:bg-purple-600 rounded-full p-2 sm:p-3 flex-shrink-0 shadow-md">
                      <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-emerald-500 bg-gradient-to-br from-emerald-50/80 to-emerald-100/50 dark:from-emerald-950/30 dark:to-emerald-900/20 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300 mb-1">Prescription Refills</p>
                      <p className="text-2xl sm:text-3xl font-extrabold text-emerald-900 dark:text-emerald-100">{todayStats.prescriptionRefills}</p>
                      <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Pending approval</p>
                    </div>
                    <div className="bg-emerald-500 dark:bg-emerald-600 rounded-full p-2 sm:p-3 flex-shrink-0 shadow-md">
                      <Pill className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Upcoming Consultations */}
              <Card>
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0 pb-2">
                  <CardTitle className="text-base">Today's Schedule</CardTitle>
                  <Button size="sm" onClick={() => setCurrentSection("worklist")}>
                    View All
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3">
                  {upcomingConsultations.map((consultation: any) => (
                    <div key={consultation.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 border rounded-lg space-y-3 sm:space-y-0">
                      <div className="flex items-center space-x-3">
                        <div className="bg-blue-50 dark:bg-blue-950/50 rounded-full p-2 flex-shrink-0">
                          {consultation.mode === "Video Call" ? (
                            <Video className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          ) : (
                            <PhoneCall className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-medium truncate">{consultation.patient}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="w-3 h-3 flex-shrink-0" />
                            <span>{moment(consultation.startedAt).format('h:mm A')}</span>
                            <span>•</span>
                            <span className="truncate">{consultation.consultationType}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 self-end sm:self-auto">
                        <Badge variant={consultation.status === "waiting" ? "destructive" : "secondary"} className="text-xs">
                          {consultation.status}
                        </Badge>
                        <Button
                          size="sm"
                          onClick={() => handleStartConsultation(consultation.id)}
                          disabled={consultation.status !== "waiting"}
                        >
                          Start
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recentActivity.length > 0 ? (
                    recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                        <div className={`rounded-full p-2 flex-shrink-0 ${activity.priority === "urgent" ? "bg-red-50 dark:bg-red-950/50" : "bg-gray-50 dark:bg-gray-900"
                          }`}>
                          <div className={activity.priority === "urgent" ? "text-red-600 dark:text-red-400" : "text-gray-600 dark:text-gray-400"}>
                            {getActivityIcon(activity.type)}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{activity.patient}</p>
                          <p className="text-sm text-muted-foreground truncate">{activity.action}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-xs text-muted-foreground">{activity.time}</p>
                          {activity.priority === "urgent" && (
                            <Badge variant="destructive" className="text-xs mt-1">Urgent</Badge>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Activity className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">No recent activity</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  <Button className="h-16 sm:h-20 flex flex-col space-y-1 sm:space-y-2 text-xs sm:text-sm" variant="outline" onClick={() => setCurrentSection("worklist")}>
                    <Users className="w-5 h-5 sm:w-6 sm:h-6" />
                    <span className="text-center leading-tight">View Worklist</span>
                  </Button>
                  <Button className="h-16 sm:h-20 flex flex-col space-y-1 sm:space-y-2 text-xs sm:text-sm" variant="outline" onClick={() => setCurrentSection("orders")}>
                    <TestTube className="w-5 h-5 sm:w-6 sm:h-6" />
                    <span className="text-center leading-tight">Review Lab Results</span>
                  </Button>
                  <Button className="h-16 sm:h-20 flex flex-col space-y-1 sm:space-y-2 text-xs sm:text-sm" variant="outline">
                    <Pill className="w-5 h-5 sm:w-6 sm:h-6" />
                    <span className="text-center leading-tight">Prescription Refills</span>
                  </Button>
                  <Button className="h-16 sm:h-20 flex flex-col space-y-1 sm:space-y-2 text-xs sm:text-sm" variant="outline">
                    <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6" />
                    <span className="text-center leading-tight">Patient Messages</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      case 'worklist':
        return <Worklist onStartConsultation={handleStartConsultation} />;
      case 'consultation':
        return <ConsultationRoom
          consultationId={selectedConsultationId}
          patientUserId={selectedPatientUserId}
          onTabChange={setCurrentSection}
        />;
      case 'orders':
        return <OrdersAndReferrals consultationId={selectedConsultationId} />;
      case 'notes':
        return <NotesAndCloseout consultationId={selectedConsultationId} onScheduleFollowup={() => setCurrentSection("worklist")} />;
      case 'patient-chats':
        return <PatientChats />;
      case 'caregiver-reports':
        return <CaregiverDailyLog />;
      case 'settings':
        return <ProviderSettings />;
      default:
        return <div>Provider Dashboard</div>;
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background flex">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <div className="w-72 bg-card border-r border-border min-h-screen flex flex-col">
            {/* VardMD Logo at Top - Bigger */}
            <div className="p-6 border-b border-border">
              <VardMDLogo size="lg" />
            </div>

            {/* Clinic/Tenant Info */}
            <div className="px-6 py-4 border-b border-border">
              <HospitalLogo hospitalName={mockTenant.name} size="md" />
              <p className="text-xs text-muted-foreground mt-2">{mockTenant.location}</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.id}
                    variant={currentSection === item.id ? 'default' : 'ghost'}
                    className="w-full justify-start space-x-2"
                    onClick={() => setCurrentSection(item.id as ProviderSection)}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Button>
                );
              })}

              {/* Logout Button After Settings */}
              <Separator className="my-2" />
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                onClick={signOut}
              >
                <LogOut className="h-4 w-4 mr-2" />
                <span>Logout</span>
              </Button>

              <div className="pt-4">
                <h3 className="text-xs font-medium text-muted-foreground/70 uppercase tracking-wider mb-2 px-2">
                  Quick Actions
                </h3>
                <div className="space-y-1">
                  <Button variant="ghost" size="sm" className="w-full justify-start text-xs">
                    <TestTube className="h-3 w-3 mr-2" />
                    Review Lab Results
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full justify-start text-xs">
                    <Pill className="h-3 w-3 mr-2" />
                    Prescription Refills
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full justify-start text-xs">
                    <MessageSquare className="h-3 w-3 mr-2" />
                    Patient Messages
                  </Button>
                </div>
              </div>
            </nav>
          </div>
        )}

        {/* Mobile Header */}
        {isMobile && (
          <div className="fixed top-0 left-0 right-0 bg-card border-b border-border z-40 px-4 py-3">
            <div className="flex items-center justify-between">
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72 p-0">
                  <VisuallyHidden>
                    <SheetTitle>Provider Portal Menu</SheetTitle>
                    <SheetDescription>Navigate through the provider portal</SheetDescription>
                  </VisuallyHidden>

                  <div className="flex flex-col h-full">
                    {/* VardMD Logo */}
                    <div className="p-6 border-b border-border">
                      <VardMDLogo size="lg" />
                    </div>

                    {/* Clinic Info */}
                    <div className="px-6 py-4 border-b border-border">
                      <HospitalLogo hospitalName={mockTenant.name} size="md" />
                      <p className="text-xs text-muted-foreground mt-2">{mockTenant.location}</p>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                      {menuItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Button
                            key={item.id}
                            variant={currentSection === item.id ? 'default' : 'ghost'}
                            className="w-full justify-start space-x-2"
                            onClick={() => {
                              setCurrentSection(item.id as ProviderSection);
                              setMobileMenuOpen(false);
                            }}
                          >
                            <Icon className="h-4 w-4" />
                            <span>{item.label}</span>
                          </Button>
                        );
                      })}

                      <Separator className="my-2" />
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/30"
                        onClick={signOut}
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        <span>Logout</span>
                      </Button>
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>

              <VardMDLogo size="sm" />

              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <Bell className="h-5 w-5" />
                </Button>
                <DarkModeToggle />
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className={`flex-1 flex flex-col ${isMobile ? 'pt-16 pb-16' : ''}`}>
          {/* Desktop Header Bar */}
          {!isMobile && (
            <div className="bg-card border-b border-border px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl">Provider Portal</h1>
                  <p className="text-sm text-muted-foreground">Clinical Workflow Management</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground/70" />
                    <Input
                      type="text"
                      placeholder="Search patients, appointments..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 w-64"
                    />
                  </div>
                  <Button variant="ghost" size="sm">
                    <Bell className="h-5 w-5" />
                  </Button>
                  <DarkModeToggle />
                  <button
                    onClick={() => setCurrentSection('settings')}
                    className="flex items-center gap-2 pl-3 border-l border-border hover:bg-accent/50 rounded-md px-3 py-1 transition-colors cursor-pointer"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={user?.profilePicture || undefined}
                        alt={getDisplayName()}
                      />
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        {getInitials()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block text-left">
                      <p className="text-sm font-medium leading-none">
                        {getDisplayName()}
                      </p>
                      <p className="text-xs text-muted-foreground">Provider</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Page Content */}
          <div className="flex-1 p-4 sm:p-6 bg-background overflow-y-auto">
            <ErrorBoundary>
              {renderContent()}
            </ErrorBoundary>
          </div>

          {/* Mobile Bottom Navigation */}
          {isMobile && (
            <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-40">
              <div className="flex justify-around py-2">
                {menuItems.slice(0, 5).map((item) => {
                  const Icon = item.icon;
                  return (
                    <Button
                      key={item.id}
                      variant={currentSection === item.id ? 'default' : 'ghost'}
                      size="sm"
                      className="flex flex-col items-center p-2 h-auto min-w-0"
                      onClick={() => setCurrentSection(item.id as ProviderSection)}
                    >
                      <Icon className="h-4 w-4 mb-1" />
                      <span className="text-xs truncate">{item.label.split(' ')[0]}</span>
                    </Button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* New Consultation Modal */}
        <ConsultationInitiation
          open={showNewConsultationModal}
          onClose={() => setShowNewConsultationModal(false)}
          onStartConsultation={handleNewConsultationStart}
        />
      </div>
    </ErrorBoundary>
  );
}    