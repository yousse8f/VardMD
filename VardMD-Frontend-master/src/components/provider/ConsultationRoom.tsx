import React, { useState, useEffect, useCallback } from "react";
import { fetchPatientProfile } from "../../lib/api/patients";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { ConsultationChat } from "./ConsultationChat";
import { NewOrderModal } from "./modals/NewOrderModal";
import { NewRxModal } from "./modals/NewRxModal";
import { ProvidersNearYou } from "./ProvidersNearYou";
import { VideoCallInterface } from "../calls/VideoCallInterface";
import { IncomingCallModal } from "../calls/IncomingCallModal";
import { useSimpleWebRTC } from "../../hooks/useSimpleWebRTC";
import socketService from "../../services/socketService";
import { getOrCreateConsultationThread } from "../../lib/api/chat";
import { toast } from "sonner";
import { useAuth } from "../auth/AuthProvider";
import { CallType } from "../../types/calls";
import { usePresence } from "../../hooks/usePresence";
import { formatLastSeen } from "../../lib/utils/formatLastSeen";
import { apiRequest } from "../../lib/api/client";
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  MessageSquare,
  User,
  Activity,
  FileText,
  TestTube,
  Pill,
  Calendar,
  Clock,
  Heart,
  Thermometer,
  Weight,
  Ruler,
  Eye,
  Volume2,
  VolumeX,
  Plus,
  Maximize
} from "lucide-react";

interface ConsultationRoomProps {
  consultationId: string | null;
  patientUserId: string | null;
  onTabChange: (tab: string) => void;
}

interface PatientSnapshot {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  emergencyContact: string;
  bloodType: string;
  allergies: string[];
  conditions: string[];
  lastVisit: string;
  vitals: {
    bloodPressure: string;
    heartRate: string;
    temperature: string;
    weight: string;
    height: string;
    respiratoryRate: string;
    oxygenSaturation: string;
  };
}

interface Encounter {
  id: string;
  date: string;
  provider: string;
  type: string;
  reason: string;
  notes: string;
  diagnosis: string;
  prescriptions: string[];
}

export function ConsultationRoom({ consultationId, patientUserId, onTabChange }: ConsultationRoomProps) {
  console.log('🏥 ConsultationRoom loading with props:', { consultationId, patientUserId });

  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("snapshot");
  const [consultationTimer, setConsultationTimer] = useState(0);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [showRxModal, setShowRxModal] = useState(false);
  const [showProvidersNearYou, setShowProvidersNearYou] = useState(false);

  // Call state
  const [isCallActive, setIsCallActive] = useState(false);
  const [currentThreadId, setCurrentThreadId] = useState<string | null>(null);
  const [callType, setCallType] = useState<CallType>('video');
  const [isVideoCallEnabled, setIsVideoCallEnabled] = useState(true);
  const [isAudioCallEnabled, setIsAudioCallEnabled] = useState(true);
  const [isFullscreenCall, setIsFullscreenCall] = useState(false);

  // WebRTC hook
  // Memoize callback functions to prevent useWebRTC hook from resetting
  const onCallEnded = useCallback(() => {
    setIsCallActive(false);
    toast.info('Call ended');
  }, []);

  const onError = useCallback((error: Error) => {
    toast.error(error.message);
    setIsCallActive(false);
  }, []);

  // WebRTC hook (New Reference Port)
  const {
    localStream,
    remoteStream,
    isConnecting,
    isConnected,
    isAudioEnabled: localAudioEnabled,
    isVideoEnabled: localVideoEnabled,
    remoteAudioEnabled,
    remoteVideoEnabled,
    debugLogs,
    init,
    startCall,
    toggleVideo: toggleVideoWebRTC,
    toggleAudio: toggleAudioWebRTC,
    incomingCall, // New state
    acceptCall,   // New method
    rejectCall,   // New method
    cleanup
  } = useSimpleWebRTC();

  // Track patient's online status
  // Note: Will show offline until backend implements presence tracking
  const { isOnline: isPatientOnline, lastSeen: patientLastSeen } = usePresence(patientUserId || undefined);

  const [patientData, setPatientData] = useState<PatientSnapshot | null>(null);
  const [loadingPatient, setLoadingPatient] = useState(false);

  useEffect(() => {
    if (patientUserId) {
      setLoadingPatient(true);
      fetchPatientProfile(patientUserId)
        .then(profile => {
          setPatientData({
            id: profile.id,
            name: `${profile.firstName} ${profile.lastName}`,
            age: profile.dateOfBirth ? new Date().getFullYear() - new Date(profile.dateOfBirth).getFullYear() : 0,
            gender: profile.gender || "Unknown",
            phone: profile.phone,
            email: profile.email,
            emergencyContact: profile.emergencyContact ? `${profile.emergencyContact.name} - ${profile.emergencyContact.phone}` : "None",
            bloodType: profile.bloodType || "Unknown",
            allergies: profile.allergies || [],
            conditions: profile.conditions || [],
            lastVisit: profile.lastVisit || "Unknown",
            vitals: profile.vitals || {
              bloodPressure: "N/A",
              heartRate: "N/A",
              temperature: "N/A",
              weight: "N/A",
              height: "N/A",
              respiratoryRate: "N/A",
              oxygenSaturation: "N/A"
            }
          });
        })
        .catch(err => {
          console.error("Failed to fetch patient profile:", err);
          toast.error("Failed to load patient details");
        })
        .finally(() => setLoadingPatient(false));
    }
  }, [patientUserId]);

  // Initialize WebRTC on mount
  useEffect(() => {
    if (user?.id) {
      init(user.id);
    }
    return () => {
      cleanup();
    }
  }, [user?.id, init, cleanup]);

  // Fetch consultation details to check for audio/video call availability
  useEffect(() => {
    const fetchConsultationCallMode = async () => {
      if (!consultationId) {
        console.warn('ConsultationRoom: consultationId is null, skipping call mode fetch');
        return;
      }

      try {
        const response = await apiRequest<{ audioCall: boolean; videoCall: boolean }>(
          `/consultation/${consultationId}/call-mode`
        );
        setIsVideoCallEnabled(response.videoCall ?? false);
        setIsAudioCallEnabled(response.audioCall ?? false);
        console.log('✅ Consultation call mode fetched:', response);
      } catch (error: any) {
        console.error('❌ Failed to fetch consultation call mode:', error);
        // Set defaults on error - don't let this error cause a logout
        // Only log the error, don't propagate it
        setIsVideoCallEnabled(false);
        setIsAudioCallEnabled(false);

        // If it's a 401, it might have already triggered logout in apiRequest
        // But we catch it here to prevent further issues
        if (error?.status === 401) {
          console.warn('⚠️ Authentication error fetching call mode - this may have triggered logout');
        }
      }
    };

    // Add a small delay to ensure user/auth is ready
    const timeoutId = setTimeout(fetchConsultationCallMode, 100);
    return () => clearTimeout(timeoutId);
  }, [consultationId])

  // Mock patient data (fallback if API fails or loading)
  const defaultPatientSnapshot: PatientSnapshot = {
    id: patientUserId || "UNKNOWN",
    name: "Adebayo Ogundimu",
    age: 45,
    gender: "Male",
    phone: "+234 803 123 4567",
    email: "adebayo.ogundimu@email.com",
    emergencyContact: "Folake Ogundimu - +234 805 987 6543",
    bloodType: "O+",
    allergies: ["Penicillin", "Shellfish"],
    conditions: ["Hypertension", "Type 2 Diabetes"],
    lastVisit: "December 15, 2024",
    vitals: {
      bloodPressure: "140/90 mmHg",
      heartRate: "78 bpm",
      temperature: "36.5°C",
      weight: "85 kg",
      height: "175 cm",
      respiratoryRate: "16/min",
      oxygenSaturation: "98%"
    }
  };

  const patientSnapshot = patientData || defaultPatientSnapshot;

  const previousEncounters: Encounter[] = [
    {
      id: "enc_1",
      date: "December 15, 2024",
      provider: "Dr. Amaka Okafor",
      type: "Follow-up",
      reason: "Hypertension management",
      notes: "Patient reports good adherence to medication. Blood pressure well controlled.",
      diagnosis: "Essential hypertension, controlled",
      prescriptions: ["Lisinopril 10mg daily", "Hydrochlorothiazide 25mg daily"]
    },
    {
      id: "enc_2",
      date: "November 1, 2024",
      provider: "Dr. Amaka Okafor",
      type: "General Consultation",
      reason: "Routine diabetes check-up",
      notes: "HbA1c improved to 7.2%. Continue current regimen.",
      diagnosis: "Type 2 diabetes mellitus, well controlled",
      prescriptions: ["Metformin 500mg twice daily", "Glipizide 5mg daily"]
    }
  ];

  const activePrescriptions = [
    {
      medication: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      startDate: "December 15, 2024",
      prescriber: "Dr. Amaka Okafor"
    },
    {
      medication: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      startDate: "November 1, 2024",
      prescriber: "Dr. Amaka Okafor"
    },
    {
      medication: "Glipizide",
      dosage: "5mg",
      frequency: "Once daily",
      startDate: "November 1, 2024",
      prescriber: "Dr. Amaka Okafor"
    }
  ];

  const pendingOrders = [
    {
      id: "ord_1",
      type: "Lab",
      name: "Lipid Panel",
      status: "Pending",
      orderedDate: "Today",
      priority: "Routine"
    },
    {
      id: "ord_2",
      type: "Lab",
      name: "HbA1c",
      status: "Completed",
      orderedDate: "2 days ago",
      priority: "Routine"
    }
  ];

  // Old socket listeners removed as new hook handles signaling internally
  useEffect(() => {
    // No-op
  }, []);

  // Initialize thread for chat when consultation room loads
  useEffect(() => {
    const initializeThread = async () => {
      console.log('🧵 Thread initialization check:', {
        userId: user?.id,
        patientId: patientSnapshot.id,
        consultationId,
        currentThreadId,
        socketConnected: socketService.isConnected()
      });

      if (!user?.id || !patientSnapshot.id || currentThreadId) {
        console.log('⏸️ Skipping thread initialization - missing data or already initialized');
        return;
      }

      try {
        console.log('🧵 Initializing thread for chat...', {
          patientId: patientSnapshot.id,
          providerId: user.id,
          consultationId: consultationId || 'undefined'
        });

        const thread = await getOrCreateConsultationThread(
          patientSnapshot.id,
          user.id,
          consultationId || undefined
        );

        console.log('✅ Thread created/retrieved:', thread);
        setCurrentThreadId(thread.id);

        // Join the thread for chat
        if (socketService.isConnected()) {
          await socketService.joinThread(thread.id);
          console.log('✅ Joined thread for chat:', thread.id);
        } else {
          console.log('⚠️ Socket not connected, cannot join thread');
        }

      } catch (error: any) {
        console.error('❌ Failed to initialize thread:', error);
      }
    };

    // Add a small delay to ensure socket is connected
    setTimeout(initializeThread, 1000);
  }, [user?.id, patientSnapshot.id, consultationId, currentThreadId]);

  const handleStartCall = async (type: CallType) => {
    if (!user?.id || !patientSnapshot.id) {
      toast.error('Missing user or patient information');
      return;
    }

    try {
      // Check if patient is online before starting call
      // Note: This will fail gracefully if backend hasn't implemented checkUserOnline
      let isOnline = true; // Default to true to allow calls when backend not ready

      try {
        isOnline = await socketService.checkUserOnline(patientSnapshot.id);
      } catch (error) {
        console.warn('⚠️ Online check not available, proceeding with call:', error);
        // Continue with call attempt even if check fails
      }

      if (!isOnline) {
        toast.warning(`${patientSnapshot.name} is currently offline. They will receive a notification about the missed call.`);

        // Send missed call notification
        socketService.sendMissedCallNotification({
          to: patientSnapshot.id,
          callType: type,
          timestamp: new Date()
        });

        return;
      }

      setCallType(type);
      toast.info(`Initiating ${type} call...`);

      console.log('📞 Starting call with:', {
        patientUserId: patientSnapshot.id,
        patientUserIdProp: patientUserId,
        providerUserId: user.id,
        consultationId
      });

      // Ensure we have a thread ID
      if (!currentThreadId) {
        toast.error('Chat thread not initialized. Please wait and try again.');
        return;
      }

      // Start the WebRTC call (Direct Signaling) with consultationId for recording
      await startCall(patientSnapshot.id, type, currentThreadId, consultationId || undefined);

      setIsCallActive(true);
      toast.success(`${type} call initiated. Waiting for patient...`);
    } catch (error: any) {
      console.error('Failed to start call:', error);
      toast.error(`Failed to start call: ${error.message}`);
      setIsCallActive(false);
    }
  };

  const handleEndCall = () => {
    console.log('🔚 Ending call...');

    cleanup(true); // Notify remote peer about call end
    setIsCallActive(false);
    toast.info('Call ended');
  };

  const formatTimer = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // If showing Providers Near You, render it as a full page
  if (showProvidersNearYou) {
    return (
      <ProvidersNearYou onBack={() => setShowProvidersNearYou(false)} />
    );
  }

  if (!consultationId) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center h-96">
          <div className="text-center">
            <Video className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl mb-2">No Active Consultation</h3>
            <p className="text-gray-600 mb-4">Select a patient from the worklist to start a consultation.</p>
            <Button onClick={() => onTabChange("worklist")}>
              Go to Worklist
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Show full-screen video call interface only when explicitly requested
  if (isCallActive && isFullscreenCall && (isConnected || isConnecting)) {
    return (
      <VideoCallInterface
        localStream={localStream}
        remoteStream={remoteStream}
        isVideoEnabled={localVideoEnabled}
        isAudioEnabled={localAudioEnabled}
        remoteVideoEnabled={remoteVideoEnabled}
        remoteAudioEnabled={remoteAudioEnabled}
        isConnecting={isConnecting}
        isConnected={isConnected}
        callType={callType}
        remoteName={patientSnapshot.name}
        remoteRole="Patient"
        onToggleVideo={toggleVideoWebRTC}
        onToggleAudio={toggleAudioWebRTC}
        onEndCall={() => {
          setIsFullscreenCall(false);
          handleEndCall();
        }}
      />
    );
  }

  // Handle incoming call with explicit Acceptance Modal
  if (incomingCall) {
    return (
      <IncomingCallModal
        open={!!incomingCall}
        callerName="Incoming Patient" // Typically provider calls patient, but if reverse happens...
        callerRole="Patient"
        callType={incomingCall.callType}
        onAccept={acceptCall}
        onReject={rejectCall}
      />
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 pb-6">
      {/* Debug Panel - Visible on Screen */}
      {debugLogs && debugLogs.length > 0 && (
        <Card className="border-2 border-blue-500 bg-blue-50 dark:bg-blue-950">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-600" />
                WebRTC Debug Log (Live) - {debugLogs.length} events
              </CardTitle>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    // Get peer connection stats for ICE candidate pairs
                    const pc = (window as any).__debugPC; // We'll expose this
                    if (!pc) {
                      toast.error('No active peer connection');
                      return;
                    }

                    try {
                      const stats = await pc.getStats(null);
                      const statsArray = Array.from(stats);
                      const candidatePairs = statsArray.filter(([_, report]: any) => report.type === 'candidate-pair');

                      let report = 'ICE Candidate Pairs:\n\n';
                      candidatePairs.forEach(([id, pair]: any) => {
                        const localCandidate = statsArray.find(([cId, _]: any) => cId === pair.localCandidateId)?.[1] as any;
                        const remoteCandidate = statsArray.find(([cId, _]: any) => cId === pair.remoteCandidateId)?.[1] as any;

                        report += `Pair: ${pair.state} ${pair.nominated ? '(NOMINATED)' : ''}\n`;
                        report += `  Local: ${localCandidate?.candidateType || 'unknown'} ${localCandidate?.protocol || ''}\n`;
                        report += `  Remote: ${remoteCandidate?.candidateType || 'unknown'} ${remoteCandidate?.protocol || ''}\n`;
                        report += `  Priority: ${pair.priority || 0}\n\n`;
                      });

                      console.log(report);
                      navigator.clipboard.writeText(report);
                      toast.success('ICE pair details copied to clipboard');
                    } catch (error) {
                      console.error('Failed to get stats:', error);
                      toast.error('Failed to get ICE stats');
                    }
                  }}
                >
                  ICE Details
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    toast.info('Testing TURN servers...');
                    const { testTurnServerConnectivity, DEFAULT_WEBRTC_CONFIG } = await import('../../types/calls');
                    const result = await testTurnServerConnectivity(DEFAULT_WEBRTC_CONFIG.iceServers);

                    if (result.working) {
                      toast.success(`TURN Test: ${result.workingServers}/${result.testedServers} servers working`);
                    } else {
                      toast.error(`TURN Test Failed: ${result.errors[0] || 'No servers working'}`);
                    }

                    console.log('TURN Test Result:', result);
                  }}
                >
                  Test TURN
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    const logText = debugLogs.map(log => `[${log.timestamp}] ${log.event}: ${log.details}`).join('\n');
                    const stateInfo = `
Current State:
- Local Stream: ${localStream ? '✓ Active' : '✗ None'}
- Remote Stream: ${remoteStream ? '✓ Active' : '✗ None'}
- Connecting: ${isConnecting ? 'Yes' : 'No'}
- Connected: ${isConnected ? 'Yes' : 'No'}
${localStream ? `- Local Tracks: ${localStream.getTracks().map(t => `${t.kind}(${t.readyState})`).join(', ')}` : ''}
${remoteStream ? `- Remote Tracks: ${remoteStream.getTracks().map(t => `${t.kind}(${t.readyState})`).join(', ')}` : ''}
`;
                    navigator.clipboard.writeText(logText + '\n' + stateInfo);
                    toast.success('Debug logs copied to clipboard');
                  }}
                >
                  Copy Logs
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-1 max-h-60 overflow-y-auto font-mono text-xs">
              {debugLogs.map((log, idx) => (
                <div key={idx} className={`flex gap-2 ${log.type === 'error' ? 'text-red-600' :
                  log.type === 'success' ? 'text-green-600' :
                    log.type === 'warning' ? 'text-orange-600' :
                      'text-gray-700 dark:text-gray-300'
                  }`}>
                  <span className="text-gray-500">{log.timestamp}</span>
                  <span className="font-semibold">{log.event}:</span>
                  <span>{log.details}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 p-2 bg-white dark:bg-gray-900 rounded text-xs">
              <div className="font-semibold mb-1">Current State:</div>
              <div className="grid grid-cols-2 gap-2">
                <div>Local Stream: <span className={localStream ? 'text-green-600' : 'text-red-600'}>{localStream ? '✓ Active' : '✗ None'}</span></div>
                <div>Remote Stream: <span className={remoteStream ? 'text-green-600' : 'text-red-600'}>{remoteStream ? '✓ Active' : '✗ None'}</span></div>
                <div>Connecting: <span className={isConnecting ? 'text-yellow-600' : 'text-gray-600'}>{isConnecting ? 'Yes' : 'No'}</span></div>
                <div>Connected: <span className={isConnected ? 'text-green-600' : 'text-gray-600'}>{isConnected ? 'Yes' : 'No'}</span></div>
                {localStream && (
                  <div className="col-span-2">
                    Local Tracks: {localStream.getTracks().map(t => `${t.kind}(${t.readyState})`).join(', ')}
                  </div>
                )}
                {remoteStream && (
                  <div className="col-span-2">
                    Remote Tracks: {remoteStream.getTracks().map(t => `${t.kind}(${t.readyState})`).join(', ')}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Left Panel - Video Call and Chat */}
        <div className="flex flex-col space-y-4">
          {/* Video Section */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="w-5 h-5" />
                    Video Consultation
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-muted-foreground">{patientSnapshot.name} • {patientSnapshot.age}y {patientSnapshot.gender}</p>
                    <div className="flex items-center gap-1">
                      <div className={`w-2 h-2 rounded-full ${isPatientOnline ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                      <span className="text-xs text-muted-foreground">
                        {formatLastSeen(patientLastSeen, isPatientOnline)}
                      </span>
                    </div>
                  </div>
                </div>
                {isCallActive && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{formatTimer(consultationTimer)}</span>
                  </div>
                )}
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Video Windows */}
              <div className="bg-gray-900 dark:bg-gray-950 rounded-lg relative aspect-video w-full">
                {isCallActive ? (
                  <div className="relative h-full">
                    {/* Remote Patient Video (Main) - SHOW IMMEDIATELY when stream exists */}
                    <div className="w-full h-full bg-gray-800 rounded-lg flex items-center justify-center overflow-hidden">
                      {remoteStream ? (
                        callType === 'video' ? (
                          <video
                            ref={(el) => {
                              if (el && remoteStream && el.srcObject !== remoteStream) {
                                console.log('🎥 Setting remote stream on inline video element');
                                el.srcObject = remoteStream;
                                // Force play immediately - don't wait for anything
                                el.play().then(() => {
                                  console.log('✅ Inline remote video playing!');
                                }).catch(e => {
                                  console.warn('Inline remote video play failed:', e);
                                  // Keep trying
                                  setTimeout(() => el.play().catch(() => { }), 100);
                                });
                              }
                            }}
                            autoPlay
                            playsInline
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="text-center text-white">
                            <User className="w-16 h-16 mx-auto mb-2" />
                            <p>{patientSnapshot.name}</p>
                            <p className="text-sm opacity-75">Audio Call</p>
                          </div>
                        )
                      ) : (
                        <div className="text-center text-white">
                          {isConnecting ? (
                            <>
                              <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse mx-auto mb-2" />
                              <p>Connecting...</p>
                              <p className="text-xs opacity-75 mt-1">Waiting for {patientSnapshot.name}</p>
                            </>
                          ) : (
                            <>
                              <User className="w-16 h-16 mx-auto mb-2" />
                              <p>{patientSnapshot.name}</p>
                              <p className="text-sm opacity-75">Waiting for video...</p>
                            </>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Provider Video (Picture-in-Picture) - SHOW IMMEDIATELY */}
                    <div className="absolute bottom-4 right-4 w-32 h-24 bg-gray-700 rounded border-2 border-white overflow-hidden">
                      {localStream ? (
                        localVideoEnabled ? (
                          <video
                            ref={(el) => {
                              if (el && localStream && el.srcObject !== localStream) {
                                console.log('🎥 Setting local stream on inline video element');
                                el.srcObject = localStream;
                                el.play().then(() => {
                                  console.log('✅ Inline local video playing!');
                                }).catch(e => console.warn('Inline local video play failed:', e));
                              }
                            }}
                            autoPlay
                            muted
                            playsInline
                            className="w-full h-full object-cover transform scale-x-[-1]"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-white bg-gray-800">
                            <VideoOff className="w-8 h-8" />
                          </div>
                        )
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white">
                          <div className="text-center">
                            <User className="w-8 h-8 mx-auto mb-1" />
                            <p className="text-xs">You</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Fullscreen Button Overlay */}
                    <button
                      onClick={() => setIsFullscreenCall(true)}
                      className="absolute top-4 right-4 bg-black/60 hover:bg-black/80 text-white p-2 rounded-lg transition-colors"
                      title="Open in fullscreen"
                    >
                      <Maximize className="w-5 h-5" />
                    </button>

                    {/* Connection Status Overlay */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {isConnecting && !isConnected && (
                        <div className="bg-yellow-500/20 text-yellow-500 px-3 py-1 rounded text-xs font-semibold flex items-center gap-1">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
                          Connecting...
                        </div>
                      )}
                      {isConnected && (
                        <div className="bg-green-500/20 text-green-500 px-3 py-1 rounded text-xs font-semibold flex items-center gap-1">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                          Connected
                        </div>
                      )}
                      {remoteStream && (
                        <div className="bg-blue-500/20 text-blue-500 px-3 py-1 rounded text-xs font-semibold">
                          Video Active ({remoteStream.getTracks().length} tracks)
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-white">
                    <div className="text-center">
                      <VideoOff className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg mb-2">Call Not Started</p>
                      <p className="text-sm opacity-75">Click "Start Call" to begin consultation</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Call Controls */}
              <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-3 sm:p-4 bg-muted/30 rounded-lg">
                {!isCallActive && !isConnecting ? (
                  <>
                    <Button
                      onClick={() => handleStartCall('video')}
                      className="bg-green-600 hover:bg-green-700"
                      size="sm"
                      disabled={isConnecting || !isVideoCallEnabled}
                    >
                      <Video className="w-4 h-4 mr-2" />
                      Start Video Call
                    </Button>
                    <Button
                      onClick={() => handleStartCall('audio')}
                      className="bg-blue-600 hover:bg-blue-700"
                      size="sm"
                      disabled={isConnecting || !isAudioCallEnabled}
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Start Audio Call
                    </Button>
                  </>
                ) : (
                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Mic Toggle */}
                    <Button
                      variant={localAudioEnabled ? "outline" : "destructive"}
                      size="sm"
                      onClick={toggleAudioWebRTC}
                      title={localAudioEnabled ? 'Mute' : 'Unmute'}
                    >
                      {localAudioEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                    </Button>

                    {/* Video Toggle */}
                    {callType === 'video' && (
                      <Button
                        variant={localVideoEnabled ? "outline" : "destructive"}
                        size="sm"
                        onClick={toggleVideoWebRTC}
                        title={localVideoEnabled ? 'Turn off camera' : 'Turn on camera'}
                      >
                        {localVideoEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                      </Button>
                    )}

                    {/* Remote Status Indicators */}
                    {isConnected && (
                      <div className="flex items-center gap-1 px-2">
                        {!remoteAudioEnabled && (
                          <div className="bg-red-500/20 rounded-full p-1" title="Patient microphone is muted">
                            <MicOff className="w-3 h-3 text-red-400" />
                          </div>
                        )}
                        {callType === 'video' && !remoteVideoEnabled && (
                          <div className="bg-red-500/20 rounded-full p-1" title="Patient camera is off">
                            <VideoOff className="w-3 h-3 text-red-400" />
                          </div>
                        )}
                      </div>
                    )}

                    {/* Fullscreen Button */}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsFullscreenCall(true)}
                      title="Open in fullscreen"
                    >
                      <Maximize className="w-4 h-4" />
                    </Button>

                    {/* End Call */}
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={handleEndCall}
                    >
                      <PhoneOff className="w-4 h-4 mr-2" />
                      End Call
                    </Button>

                    {/* Status Badges */}
                    {isConnecting && (
                      <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-500">
                        Connecting...
                      </Badge>
                    )}
                    {isConnected && (
                      <Badge variant="secondary" className="bg-green-500/20 text-green-500">
                        Connected
                      </Badge>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Chat Section */}
          <Card className="flex flex-col h-[500px] lg:h-[600px]">
            <CardContent className="p-0 h-full">
              <ConsultationChat
                patientName={patientSnapshot.name}
                threadId={currentThreadId || undefined}
                patientUserId={patientSnapshot.id}
              />
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Patient Chart */}
        <Card className="h-auto lg:h-[calc(100vh-12rem)]">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Patient Chart
            </CardTitle>
          </CardHeader>

          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
              <TabsList className="grid w-full grid-cols-6">
                <TabsTrigger value="snapshot" className="text-xs sm:text-sm">Snapshot</TabsTrigger>
                <TabsTrigger value="soap" className="text-xs sm:text-sm">SOAP</TabsTrigger>
                <TabsTrigger value="orders" className="text-xs sm:text-sm">Orders</TabsTrigger>
                <TabsTrigger value="prescriptions" className="text-xs sm:text-sm">Rx</TabsTrigger>
                <TabsTrigger value="followup" className="text-xs sm:text-sm">Follow-up</TabsTrigger>
                <TabsTrigger value="providers" className="text-xs sm:text-sm">Providers</TabsTrigger>
              </TabsList>

              <div className="max-h-[600px] lg:max-h-[calc(100vh-20rem)] overflow-y-auto">
                <TabsContent value="snapshot" className="space-y-4 mt-0">
                  {/* Patient Demographics */}
                  <div className="space-y-3">
                    <h4 className="font-medium flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Patient Information
                    </h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <Label className="text-xs text-gray-500">Phone</Label>
                        <p>{patientSnapshot.phone}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-gray-500">Blood Type</Label>
                        <p>{patientSnapshot.bloodType}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-gray-500">Emergency Contact</Label>
                        <p>{patientSnapshot.emergencyContact}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-gray-500">Last Visit</Label>
                        <p>{patientSnapshot.lastVisit}</p>
                      </div>
                    </div>
                  </div>

                  {/* Vital Signs */}
                  <div className="space-y-3">
                    <h4 className="font-medium flex items-center gap-2">
                      <Activity className="w-4 h-4" />
                      Latest Vital Signs
                    </h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-red-500" />
                        <div>
                          <Label className="text-xs text-gray-500">Blood Pressure</Label>
                          <p>{patientSnapshot.vitals.bloodPressure}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-blue-500" />
                        <div>
                          <Label className="text-xs text-gray-500">Heart Rate</Label>
                          <p>{patientSnapshot.vitals.heartRate}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Thermometer className="w-4 h-4 text-orange-500" />
                        <div>
                          <Label className="text-xs text-gray-500">Temperature</Label>
                          <p>{patientSnapshot.vitals.temperature}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Weight className="w-4 h-4 text-green-500" />
                        <div>
                          <Label className="text-xs text-gray-500">Weight</Label>
                          <p>{patientSnapshot.vitals.weight}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Allergies & Conditions */}
                  <div className="space-y-3">
                    <h4 className="font-medium">Allergies & Conditions</h4>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-xs text-gray-500">Known Allergies</Label>
                        <div className="flex gap-2 mt-1">
                          {patientSnapshot.allergies.map((allergy, index) => (
                            <Badge key={index} variant="destructive" className="text-xs">
                              {allergy}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <Label className="text-xs text-gray-500">Active Conditions</Label>
                        <div className="flex gap-2 mt-1">
                          {patientSnapshot.conditions.map((condition, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {condition}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Previous Encounters */}
                  <div className="space-y-3">
                    <h4 className="font-medium">Recent Encounters</h4>
                    <div className="space-y-2">
                      {previousEncounters.slice(0, 2).map((encounter) => (
                        <div key={encounter.id} className="border rounded p-3 text-sm">
                          <div className="flex justify-between items-start mb-1">
                            <p className="font-medium">{encounter.reason}</p>
                            <Badge variant="outline" className="text-xs">{encounter.type}</Badge>
                          </div>
                          <p className="text-xs text-gray-500 mb-1">{encounter.date} • {encounter.provider}</p>
                          <p className="text-xs">{encounter.diagnosis}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="soap" className="space-y-4 mt-0">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="subjective">Subjective (S)</Label>
                      <Textarea
                        id="subjective"
                        placeholder="Patient's chief complaint and history..."
                        className="mt-1"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="objective">Objective (O)</Label>
                      <Textarea
                        id="objective"
                        placeholder="Physical examination findings, vital signs..."
                        className="mt-1"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="assessment">Assessment (A)</Label>
                      <Textarea
                        id="assessment"
                        placeholder="Clinical impression, differential diagnosis..."
                        className="mt-1"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="plan">Plan (P)</Label>
                      <Textarea
                        id="plan"
                        placeholder="Treatment plan, medications, follow-up..."
                        className="mt-1"
                        rows={3}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Save Draft</Button>
                      <Button size="sm">Save Note</Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="orders" className="space-y-4 mt-0">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">Orders & Referrals</h4>
                      <Button size="sm" onClick={() => setShowOrderModal(true)}>
                        <Plus className="w-4 h-4 mr-1" />
                        New Order
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {pendingOrders.map((order) => (
                        <div key={order.id} className="border rounded p-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium text-sm">{order.name}</p>
                              <p className="text-xs text-gray-500">{order.type} • {order.orderedDate}</p>
                            </div>
                            <Badge variant={order.status === "Completed" ? "default" : "secondary"} className="text-xs">
                              {order.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="prescriptions" className="space-y-4 mt-0">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">Active Prescriptions</h4>
                      <Button size="sm" onClick={() => setShowRxModal(true)}>
                        <Plus className="w-4 h-4 mr-1" />
                        New Rx
                      </Button>
                    </div>
                    <div className="space-y-2">
                      {activePrescriptions.map((prescription, index) => (
                        <div key={index} className="border rounded p-3">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium text-sm">{prescription.medication} {prescription.dosage}</p>
                              <p className="text-xs text-gray-500">{prescription.frequency}</p>
                              <p className="text-xs text-gray-400">Started: {prescription.startDate}</p>
                            </div>
                            <Pill className="w-4 h-4 text-blue-500" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="followup" className="space-y-4 mt-0">
                  <div className="space-y-4">
                    <h4 className="font-medium flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Schedule Follow-up
                    </h4>
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor="followup-date">Follow-up Date</Label>
                        <Input type="date" id="followup-date" className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="followup-reason">Reason for Follow-up</Label>
                        <Textarea
                          id="followup-reason"
                          placeholder="Reason for follow-up appointment..."
                          className="mt-1"
                          rows={3}
                        />
                      </div>
                      <Button size="sm" className="w-full">
                        Schedule Follow-up
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="providers" className="space-y-4 mt-0">
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground text-center py-8">
                      Click the button below to view and connect with healthcare providers near you
                    </p>
                    <Button
                      size="sm"
                      className="w-full"
                      onClick={() => setShowProvidersNearYou(true)}
                    >
                      View Providers Near You
                    </Button>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <NewOrderModal
        open={showOrderModal}
        onClose={() => setShowOrderModal(false)}
        patientName={patientSnapshot.name}
      />
      <NewRxModal
        open={showRxModal}
        onClose={() => setShowRxModal(false)}
        patientName={patientSnapshot.name}
      />
    </div>
  );
}