import React, { useState, useEffect, useCallback } from "react";
import { useIsMobile } from "../ui/use-mobile";
import { ErrorBoundary } from "../ErrorBoundary";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { VardMDLogo } from "../VardMDLogo";
import { DarkModeToggle } from "../DarkModeToggle";
import { NotificationsBell } from "./NotificationsBell";
import { BookingFlow } from "./BookingFlow";
import { MyConsultations } from "./MyConsultations";
import { MyHealth } from "./MyHealth";
import { Billing } from "./Billing";
import { Messages } from "./Messages";
import { PatientSettings } from "./PatientSettings";
import { PatientChatInterface } from "./PatientChatInterface";
import { VardMDPartners } from "./VardMDPartners";
import { PaymentCallback } from "./PaymentCallback";
import { IncomingCallModal } from "../calls/IncomingCallModal";
import { VideoCallInterface } from "../calls/VideoCallInterface";
import { useSimpleWebRTC } from "../../hooks/useSimpleWebRTC";
import socketService from "../../services/socketService";
import { useAuth } from "../auth/AuthProvider";
import { getThreadById } from "../../lib/api/chat";
import { toast as reactToast } from "react-toastify";
import { toast } from "sonner";
import { useDashboardSummary } from "../../hooks/api/useDashboardSummary";
import { IncomingCallData, CallType } from "../../types/calls";
import { apiRequest } from "../../lib/api/client";
import {
  Calendar,
  Clock,
  Activity,
  User,
  Home,
  CreditCard,
  MessageSquare,
  Stethoscope,
  Heart,
  Settings,
  LogOut,
  ChevronDown,
  Menu,
  Building2,
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "../ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

type PatientSection =
  | "dashboard"
  | "consultations"
  | "health"
  | "billing"
  | "messages"
  | "vardmd-partners"
  | "payment-callback"
  | "settings";

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "consultations", label: "My Consultations", icon: Stethoscope },
  { id: "health", label: "My Health", icon: Heart },
  { id: "billing", label: "Billings", icon: CreditCard },
  { id: "messages", label: "Messages", icon: MessageSquare },
  { id: "vardmd-partners", label: "VardMD Partners", icon: Building2 },
  { id: "settings", label: "Settings", icon: Settings },
];

export function PatientDashboard() {
  // ----------------- Hooks -----------------
  const [upcomingAppointments, setUpcomingAppointments] = useState<any[]>([]);
  const [recentConsultations, setRecentConsultations] = useState<any[]>([]);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const [currentSection, setCurrentSection] = useState<PatientSection>("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showIncomingCall, setShowIncomingCall] = useState(false);
  const [incomingCallData, setIncomingCallData] = useState<IncomingCallData | null>(null);
  const [isInCall, setIsInCall] = useState(false);
  const [currentCallType, setCurrentCallType] = useState<CallType>('video');
  const [initialConsultationId, setInitialConsultationId] = useState<string | null>(null);
  const [callerName, setCallerName] = useState("Incoming Provider");
  const [callerRole, setCallerRole] = useState("Provider");

  const isMobile = useIsMobile();
  const { signOut, user } = useAuth();

  const {
    localStream,
    remoteStream,
    isConnecting,
    isConnected,
    isAudioEnabled,
    isVideoEnabled,
    remoteAudioEnabled,
    remoteVideoEnabled,
    incomingCall,
    acceptCall,
    rejectCall,
    toggleVideo,
    toggleAudio,
    init,
    cleanup
  } = useSimpleWebRTC();

  const { data: dashboardSummary, isLoading: isSummaryLoading, error: summaryError, refetch: refetchSummary } =
    useDashboardSummary("patient");

  // ----------------- Derived / Local Data -----------------
  const storedCurrentUser =
    JSON.parse(localStorage.getItem("currentUser") || "null") ||
    JSON.parse(sessionStorage.getItem("currentUser") || "null");

  const storedAuthUser =
    JSON.parse(localStorage.getItem("auth-user") || "null") ||
    JSON.parse(sessionStorage.getItem("auth-user") || "null");

  const uploadedPic =
    localStorage.getItem("uploadedProfilePicture") ||
    sessionStorage.getItem("uploadedProfilePicture") ||
    null;

  const fullName =
    user?.firstName && user?.lastName
      ? `${user.firstName} ${user.lastName}`
      : storedCurrentUser?.firstName && storedCurrentUser?.lastName
        ? `${storedCurrentUser.firstName} ${storedCurrentUser.lastName}`
        : storedAuthUser?.fullName
          ? storedAuthUser.fullName
          : "E.C Daniel";

  const profilePicture =
    user?.profilePicture ||
    uploadedPic ||
    storedCurrentUser?.profilePicture ||
    "https://cdn.example.com/profile/default.jpg";

  // ----------------- Callbacks -----------------
  const onCallEnded = useCallback(() => {
    setIsInCall(false);
    toast.info('Call ended');
  }, []);

  const onError = useCallback((error: Error) => {
    toast.error(error.message);
    setIsInCall(false);
  }, []);

  const handleEndCall = () => {
    cleanup(true);
    setIsInCall(false);
    toast.info('Call ended');
  };

  const handleLogout = async () => {
    try {
      await signOut();
      const keysToRemove = [
        "currentUser",
        "auth-user",
        "auth-session",
        "accessToken",
        "refreshToken",
        "uploadedProfilePicture",
        "vardmd_token"
      ];
      keysToRemove.forEach(key => {
        localStorage.removeItem(key);
        sessionStorage.removeItem(key);
      });
      reactToast.success("Sign-Out Successfully!", { position: "top-right", autoClose: 3000 });
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  const fetchConsultationSummary = async () => {
    try {
      setLoadingSummary(true);

      const data = await apiRequest<any>("/patients/consultations-summary", { method: "GET" });
      console.log("Consultation summary data", data); // ✅ should show {scheduled: [], completed: [...]}

      // Scheduled → upcomingAppointments
      const upcoming = data?.scheduled?.map((item: any) => ({
        id: item.id,
        doctor: `${item.provider?.user?.firstName} ${item.provider?.user?.lastName}`,
        specialty: item.provider?.specialties,
        date: new Date(item.startedAt).toLocaleDateString(),
        time: new Date(item.startedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: item.status === "CONFIRMED" ? "scheduled" : item.status,
        type: item.consultationType,
      })) ?? [];

      // Completed → recentConsultations
      const recent = data?.completed?.map((item: any) => ({
        id: item.id,
        doctor: `${item.provider?.user?.firstName} ${item.provider?.user?.lastName}`,
        specialty: item.provider?.specialties,
        date: new Date(item.startedAt).toLocaleDateString(),
        status: item.status === "COMPLETED" ? "past" : item.status,
        diagnosis: item.reason || "N/A",
        type: item.consultationType,
      })) ?? [];

      setUpcomingAppointments(upcoming);
      setRecentConsultations(recent);

      console.log("Consultation Summary:", { upcoming, recent }); // ✅ should show arrays now
    } catch (error: any) {
      toast.error(error?.message || "Failed to load consultations summary");
    } finally {
      setLoadingSummary(false);
    }
  };




  // ----------------- Effects -----------------
  useEffect(() => {
    if (user?.id) init(user.id);
    return () => cleanup();
  }, [user?.id, init, cleanup]);

  useEffect(() => {
    fetchConsultationSummary();

    // Check for payment callback URL on mount
    const path = window.location.pathname;
    if (path.includes("/payment/callback")) {
      setCurrentSection("payment-callback");
    }
  }, []);

  // Fetch caller details when incoming call has threadId or senderId
  useEffect(() => {
    let isMounted = true;

    if (incomingCall) {
      // Reset first to avoid stale data
      setCallerName("Finding Provider...");
      setCallerRole("...");

      const fetchCallerDetails = async () => {
        console.log("📞 Incoming Call Data:", incomingCall);

        let foundName = "Incoming Provider";
        let foundRole = "Provider";
        let providerFound = false;

        // STRATEGY 1: DIRECT CACHE-BUSTED PROVIDER LOOKUP (Priority)
        // User explicitly requested: "call this api... /providers?user={id}... extract... data of that provider"
        if (incomingCall.senderId) {
          try {
            console.log("🔍 [Strg 1] Fetching Provider via Direct API:", incomingCall.senderId);

            // 1. Fetch provider details directly
            // Note: API returns { success: true, data: [...] } wrapper
            const response = await apiRequest<any>(`/providers?user=${incomingCall.senderId}&t=${Date.now()}`);
            const providers = Array.isArray(response) ? response : (response.data || []);

            if (!isMounted) return;

            if (providers && providers.length > 0) {
              // 2. FILTER BY ID: Ensure we pick the provider that matches the senderId exactly.
              // The user emphasized checking "on the basis of the id".
              const matchingProvider = providers.find((p: any) => p.userId === incomingCall.senderId || p.user?.id === incomingCall.senderId);

              const provider = matchingProvider || providers[0]; // Fallback to first if exact match logic fails but API returned data

              providerFound = true;
              console.log("✅ [Strg 1] Verified Active Caller Found:", provider);

              // Extract Name
              // PRIORITY 1: Provider Profile Fields (Explicit First/Last + Title)
              if (provider.firstName || provider.lastName) {
                const title = provider.title || 'Dr.';
                const fName = provider.firstName || '';
                const lName = provider.lastName || '';
                const raw = `${fName} ${lName}`.trim();

                // If the name is just "M. Umar" but we want to show it, we use the title.
                // However, user said "Actual Provider Name" instead of "Dr. M. Umar".
                // Assuming "M. Umar" came from User fields, and Provider fields have the Real Name.
                foundName = raw.toLowerCase().startsWith('dr.') ? raw : `${title} ${raw}`;
              }
              // PRIORITY 2: Flatter Name field
              else if (provider.name) {
                foundName = provider.name.startsWith('Dr.') ? provider.name : `Dr. ${provider.name}`;
              }
              // PRIORITY 3: User Account Fields (Fallback)
              else if (provider.user) {
                const fName = provider.user.firstName || '';
                const lName = provider.user.lastName || '';
                const raw = `${fName} ${lName}`.trim();

                // Avoid "Dr. Dr." double prefix if user data already has it
                foundName = raw.toLowerCase().startsWith('dr.') ? raw : `Dr. ${raw}`;
              }

              // Extract Role
              // Data Source: provider.specialties (e.g. "General")
              if (provider.specialties) {
                foundRole = Array.isArray(provider.specialties) ? provider.specialties.join(", ") : provider.specialties;
              } else if (provider.specialty) {
                foundRole = provider.specialty;
              } else if (provider.profession) {
                // Fallback to profession (e.g. "doctor") if specialty missing
                foundRole = provider.profession.charAt(0).toUpperCase() + provider.profession.slice(1);
              }
            }
          } catch (e) {
            console.warn("⚠️ [Strg 1] direct provider fetch failed:", e);
          }
        }

        // STRATEGY 2: Thread Participant Scan (Fallback)
        // If the direct API didn't give us a provider (maybe sender isn't a 'provider' user type directly linkable?), check thread participants.
        // STRATEGY 2: THREAD API (CORRECT STRUCTURE)
        if (!providerFound && incomingCall.threadId) {
          try {
            console.log("🔍 [Strg 2] Fetching thread provider via thread API");

            const threadResponse = await apiRequest<any>(
              `/chat/threads/${incomingCall.threadId}?t=${Date.now()}`
            );

            if (!isMounted) return;

            const thread = threadResponse?.data;

            if (thread?.provider) {
              const provider = thread.provider;
              const user = provider.user;

              providerFound = true;

              if (user) {
                const raw = `${user.firstName || ""} ${user.lastName || ""}`.trim();
                foundName = raw.startsWith("Dr.") ? raw : `Dr. ${raw}`;
              }

              if (provider.specialties) {
                foundRole = Array.isArray(provider.specialties)
                  ? provider.specialties.join(", ")
                  : provider.specialties;
              }

              console.log("✅ [Strg 2] Provider resolved from thread:", {
                name: foundName,
                role: foundRole,
              });
            }
          } catch (e) {
            console.error("❌ Thread provider fetch failed:", e);
          }
        }


        if (isMounted) {
          console.log("📞 Final Resolved Caller:", { name: foundName, role: foundRole });
          setCallerName(foundName);
          setCallerRole(foundRole);
        }
      };

      fetchCallerDetails();
    }

    return () => {
      isMounted = false;
    };
  }, [incomingCall]);
  console.log("📞 Caller Name:", callerName);
  console.log("📞 Caller Role:", callerRole);
  // ----------------- Render Content -----------------
  const renderContent = () => {
    switch (currentSection) {
      case "dashboard":
        return (
          <div className="space-y-6 sm:space-y-8">
            {/* Welcome Section */}
            <div className="mb-6 sm:mb-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-semibold text-foreground mb-2">
                    Welcome back, {fullName}
                  </h1>
                  <p className="text-muted-foreground mb-4 sm:mb-6">
                    Good afternoon! Manage your health appointments and consultations with ease.
                  </p>
                  <Button onClick={() => setShowBooking(true)} size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                    <Calendar className="h-5 w-5 mr-2" />
                    Book New Consultation
                  </Button>
                </div>
                <div className="hidden lg:block">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1614579093335-b6ab37ddaace?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjB0ZWxlbWVkaWNpbmUlMjB2aWRlbyUyMGNhbGx8ZW58MXx8fHwxNzU2NTM1MzM2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Doctor consultation"
                    className="w-full h-64 object-cover rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </div>

            {/* Chat Interface */}
            <div className="mb-6 sm:mb-8">
              <PatientChatInterface />
            </div>

            {/* Appointments & Consultations */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8">
              {/* Upcoming Appointments */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <Calendar className="h-5 w-5" />
                    <span>Upcoming Appointments</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingAppointments.length > 0 ? (
                      upcomingAppointments.map((appointment) => (
                        <div
                          key={appointment.id}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 border rounded-lg space-y-2 sm:space-y-0"
                        >
                          <div className="flex items-center space-x-3 sm:space-x-4">
                            <div className="bg-primary/10 rounded-full p-2 flex-shrink-0">
                              <User className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="font-medium text-sm sm:text-base truncate">{appointment.doctor}</h4>
                              <p className="text-xs sm:text-sm text-muted-foreground">{appointment.specialty}</p>
                              <div className="flex items-center space-x-2 mt-1">
                                <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground/70 flex-shrink-0" />
                                <span className="text-xs sm:text-sm text-muted-foreground">{appointment.date} at {appointment.time}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center justify-between sm:flex-col sm:items-end">
                            <Badge variant={appointment.status === "confirmed" ? "default" : "secondary"} className="text-xs">
                              {appointment.status}
                            </Badge>
                            <p className="text-xs sm:text-sm text-muted-foreground sm:mt-1">{appointment.type}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">No upcoming appointments.</p>
                    )}
                    <Button variant="outline" className="w-full" onClick={() => setCurrentSection("consultations")}>
                      View All Consultations
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Consultations */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                    <Activity className="h-5 w-5" />
                    <span>Recent Consultations</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentConsultations.length > 0 ? (
                      recentConsultations.map((consultation) => (
                        <div
                          key={consultation.id}
                          className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 border rounded-lg space-y-2 sm:space-y-0"
                        >
                          <div className="flex items-center space-x-3 sm:space-x-4">
                            <div className="bg-green-50 dark:bg-green-950/50 rounded-full p-2 flex-shrink-0">
                              <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 dark:text-green-400" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="font-medium text-sm sm:text-base truncate">{consultation.doctor}</h4>
                              <p className="text-xs sm:text-sm text-muted-foreground">{consultation.specialty}</p>
                              <p className="text-xs sm:text-sm text-muted-foreground/70">{consultation.date}</p>
                            </div>
                          </div>
                          <div className="flex items-center justify-between sm:flex-col sm:items-end">
                            <Badge variant="outline" className="text-xs">{consultation.status}</Badge>
                            <p className="text-xs sm:text-sm text-muted-foreground sm:mt-1 truncate">{consultation.diagnosis}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">No recent consultations.</p>
                    )}
                    <Button variant="outline" className="w-full" onClick={() => setCurrentSection("health")}>
                      View My Health Records
                    </Button>
                  </div>
                </CardContent>
              </Card>

            </div>

          </div>
        );
      case "consultations":
        return <MyConsultations initialConsultationId={initialConsultationId} />;
      case "health":
        return <MyHealth />;
      case "billing":
        return <Billing />;
      case "messages":
        return <Messages />;
      case "vardmd-partners":
        return <VardMDPartners />;
      case "payment-callback":
        return (
          <PaymentCallback
            onComplete={(id) => {
              if (id) setInitialConsultationId(id);
              setCurrentSection("consultations");
              // Clear the URL to avoid re-triggering callback on refresh
              window.history.replaceState({}, "", "/");
            }}
          />
        );
      case "settings":
        return <PatientSettings />;
      default:
        return <div>Dashboard content</div>;
    }
  };

  // ----------------- Conditional Rendering After Hooks -----------------
  if (showBooking) return <BookingFlow onBack={() => setShowBooking(false)} onComplete={() => setShowBooking(false)} />;

  if (isConnected || isConnecting) {
    return (
      <VideoCallInterface
        localStream={localStream}
        remoteStream={remoteStream}
        isVideoEnabled={isVideoEnabled}
        isAudioEnabled={isAudioEnabled}
        remoteVideoEnabled={remoteVideoEnabled}
        remoteAudioEnabled={remoteAudioEnabled}
        isConnecting={isConnecting}
        isConnected={isConnected}
        callType={currentCallType}
        remoteName={callerName}
        remoteRole={callerRole}
        onToggleVideo={toggleVideo}
        onToggleAudio={toggleAudio}
        onEndCall={handleEndCall}
      />
    );
  }

  if (incomingCall) {
    return (
      <IncomingCallModal
        open={!!incomingCall}
        callerName={callerName}
        callerRole={callerRole}
        callType={incomingCall.callType}
        onAccept={acceptCall}
        onReject={rejectCall}
      />
    );
  }

  // ----------------- Main Render -----------------
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background flex">
        {/* Sidebar - Desktop */}

        <div className="hidden lg:flex lg:flex-col w-64 bg-card border-r border-border min-h-screen">
          <div className="p-6 border-b border-border">
            <div className="flex flex-col items-center">
              <VardMDLogo size="xl" />
              <p className="text-xs text-muted-foreground mt-2">Powered by care</p>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentSection === item.id;
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  className={`w-full justify-start space-x-3 ${isActive ? "bg-primary text-primary-foreground hover:bg-primary/90" : "hover:bg-accent"}`}
                  onClick={() => setCurrentSection(item.id as PatientSection)}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Button>
              );
            })}

            <Button
              variant="ghost"
              className="w-full justify-start space-x-3 text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-h-screen">
          {/* Header */}
          <div className="bg-card border-b border-border px-4 sm:px-6 py-4 sticky top-0 z-40">
            {/* ... Header content unchanged ... */}
            <div className="flex items-center justify-between">
              {/* Left side - Mobile menu and logo */}
              <div className="flex items-center space-x-4">
                {/* Mobile Menu Button */}
                <Sheet
                  open={isMobileMenuOpen}
                  onOpenChange={setIsMobileMenuOpen}
                >
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="lg:hidden">
                      <Menu className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-64 p-0">
                    {/* Mobile Sidebar */}
                    <div className="flex flex-col h-full">
                      {/* Logo Section */}
                      <div className="p-6 border-b border-border">
                        <div className="flex flex-col items-center">
                          <VardMDLogo size="xl" />
                          <p className="text-xs text-muted-foreground mt-2">
                            Powered by care
                          </p>
                        </div>
                      </div>

                      {/* Menu Items */}
                      <nav className="flex-1 p-4 space-y-1">
                        {menuItems.map((item) => {
                          const Icon = item.icon;
                          const isActive = currentSection === item.id;
                          return (
                            <Button
                              key={item.id}
                              variant={isActive ? "default" : "ghost"}
                              className={`w-full justify-start space-x-3 ${isActive
                                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                : "hover:bg-accent"
                                }`}
                              onClick={() => {
                                setCurrentSection(item.id as PatientSection);
                                setIsMobileMenuOpen(false);
                              }}
                            >
                              <Icon className="h-4 w-4" />
                              <span>{item.label}</span>
                            </Button>
                          );
                        })}

                        {/* Logout Button */}
                        <Button
                          variant="ghost"
                          className="w-full justify-start space-x-3 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={handleLogout}
                        >
                          <LogOut className="h-4 w-4" />
                          <span>Logout</span>
                        </Button>
                      </nav>
                    </div>
                  </SheetContent>
                </Sheet>

                {/* Logo for mobile */}
                <div className="lg:hidden">
                  <VardMDLogo size="md" />
                </div>
              </div>

              {/* Right side - Dark Mode, Notifications, User */}
              <div className="flex items-center space-x-2 sm:space-x-3">
                {/* Dark Mode Toggle */}
                <DarkModeToggle variant="icon-only" size="sm" />

                {/* Notifications Bell */}
                <NotificationsBell />

                {/* User Avatar and Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center space-x-2 hover:bg-accent"
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={profilePicture}
                          alt={user?.fullName || "User"}
                        />

                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {user?.fullName
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("")
                            .substring(0, 2)
                            .toUpperCase() || "AB"}
                        </AvatarFallback>
                      </Avatar>
                      <span className="hidden md:block font-medium">
                        {fullName}
                      </span>
                      <ChevronDown className="h-4 w-4 hidden md:block" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem
                      onClick={() => setCurrentSection("settings")}
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-destructive focus:text-destructive"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>

          {/* Page Content */}
          <div className="flex-1 p-4 sm:p-6 bg-background overflow-auto">
            <ErrorBoundary>{renderContent()}</ErrorBoundary>
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}
