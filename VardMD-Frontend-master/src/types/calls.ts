// Call-related types and interfaces

export type CallType = 'video' | 'audio';

export type CallStatus = 'idle' | 'calling' | 'ringing' | 'connected' | 'ended' | 'rejected' | 'failed';

export interface CallParticipant {
  id: string;
  name: string;
  email: string;
  role: string;
  profilePicture?: string;
}

export interface CallSession {
  id: string;
  type: CallType;
  status: CallStatus;
  caller: CallParticipant;
  receiver: CallParticipant;
  threadId: string;
  startTime?: Date;
  endTime?: Date;
  duration?: number;
}

export interface IncomingCallData {
  from: string;
  fromUser: {
    id: string;
    email: string;
    role: string;
    firstName?: string;
    lastName?: string;
  };
  offer: RTCSessionDescriptionInit;
  callType: CallType;
  threadId: string;
}

export interface CallEventHandlers {
  onCallAnswered?: (data: { answer: RTCSessionDescriptionInit; from: string }) => void;
  onCallRejected?: (data: { from: string; reason: string }) => void;
  onCallEnded?: (data: { from: string }) => void;
  onCallFailed?: (data: { message: string; to: string }) => void;
  onIceCandidate?: (data: { candidate: RTCIceCandidateInit; from: string }) => void;
  onIncomingCall?: (data: IncomingCallData) => void;
}

export interface MediaStreamControls {
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  isSpeakerEnabled: boolean;
  toggleVideo: () => void;
  toggleAudio: () => void;
  toggleSpeaker: () => void;
}

export interface WebRTCConfig {
  iceServers: RTCIceServer[];
  iceCandidatePoolSize?: number;
  bundlePolicy?: RTCBundlePolicy;
  rtcpMuxPolicy?: RTCRtcpMuxPolicy;
  iceTransportPolicy?: RTCIceTransportPolicy;
}

// Build ICE servers using env-provided TURN if available
function buildIceServers(): RTCIceServer[] {
  // Use proper import.meta.env access for Vite
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const env = (import.meta as any).env as Record<string, string | undefined>;
  const debugTurnOnly = env.VITE_DEBUG_TURN_ONLY === 'true';
  
  const servers: RTCIceServer[] = [];

  // Add STUN servers unless in debug TURN-only mode
  if (!debugTurnOnly) {
    servers.push(
      // Core STUN servers (match the HTML demos)
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      // Extra STUN fallbacks
      { urls: 'stun:stun.services.mozilla.com' },
      { urls: 'stun:stun.nextcloud.com:443' }
    );
  } else {
    console.warn('🚨 DEBUG MODE: TURN-ONLY (STUN servers disabled)');
    console.warn('   This forces all traffic through TURN relay to test TURN server configuration');
  }

  // Optional TURN servers via env (comma-separated)
  const turnUrls = env.VITE_TURN_URLS as string | undefined;
  const turnUsername = env.VITE_TURN_USERNAME as string | undefined;
  const turnCredential = env.VITE_TURN_CREDENTIAL as string | undefined;
  
  // Always log TURN configuration status (critical for debugging)
  console.log('🔍 TURN Configuration Check:', {
    VITE_TURN_URLS: turnUrls ? `✅ Set: ${turnUrls}` : '❌ Missing',
    VITE_TURN_USERNAME: turnUsername ? `✅ Set: ${turnUsername}` : '❌ Missing',
    VITE_TURN_CREDENTIAL: turnCredential ? '✅ Set (hidden)' : '❌ Missing',
    VITE_DEBUG_TURN_ONLY: debugTurnOnly ? '✅ Enabled' : '❌ Disabled',
    allTurnEnvKeys: Object.keys(env).filter(k => k.startsWith('VITE_TURN'))
  });

  if (turnUrls && turnUsername && turnCredential) {
    const urlList = turnUrls.split(',').map(u => u.trim()).filter(Boolean);
    console.log('🔧 TURN Configuration:', {
      urls: urlList,
      username: turnUsername,
      credentialSet: !!turnCredential,
      turnOnlyMode: debugTurnOnly
    });
    
    // Create a separate server entry for each TURN URL
    // Ports 443 and 80 are TCP-only, so don't add UDP variants for them
    urlList.forEach(url => {
      const isTcpOnlyPort = url.includes(':443') || url.includes(':80');
      const alreadyHasTransport = url.includes('?transport=');
      
      if (isTcpOnlyPort && !alreadyHasTransport) {
        // Ports 443 and 80 are TCP-only - don't add UDP variant
        const tcpUrl = url + '?transport=tcp';
        servers.push({
          urls: tcpUrl,
          username: turnUsername,
          credential: turnCredential
        });
        console.log(`  ✅ Added TCP-only (443/80): ${tcpUrl}`);
      } else if (!isTcpOnlyPort && !alreadyHasTransport) {
        // For other ports (like 3478), add UDP (default) and TCP variant
        // Add the original URL (UDP by default)
        servers.push({
          urls: url,
          username: turnUsername,
          credential: turnCredential
        });
        
        // Also add TCP variant for ports that support it
        const tcpUrl = url + '?transport=tcp';
        servers.push({
          urls: tcpUrl,
          username: turnUsername,
          credential: turnCredential
        });
        console.log(`  ✅ Added UDP + TCP variants: ${url} and ${tcpUrl}`);
      } else {
        // URL already has transport specified, use as-is
        servers.push({
          urls: url,
          username: turnUsername,
          credential: turnCredential
        });
        console.log(`  ✅ Added as-is: ${url}`);
      }
    });
    
    console.log(`🔧 Total TURN servers configured: ${servers.filter(s => s.username).length} (with TCP variants)`);
  } else {
    console.warn('⚠️ TURN servers not configured. Cross-network video calls may fail.');
    if (!turnUrls) console.warn('  Missing: VITE_TURN_URLS');
    if (!turnUsername) console.warn('  Missing: VITE_TURN_USERNAME');
    if (!turnCredential) console.warn('  Missing: VITE_TURN_CREDENTIAL');
    
    if (debugTurnOnly) {
      console.error('❌ CRITICAL: TURN-only mode enabled but no TURN servers configured!');
      console.error('   Calls will FAIL without TURN servers in this mode.');
    }
  }

  return servers;
}

const iceServers = buildIceServers();
console.log('🔧 WebRTC ICE Servers configured:', iceServers.map(s => ({
  urls: Array.isArray(s.urls) ? s.urls : [s.urls],
  hasCredentials: !!(s.username && s.credential)
})));

// Check if we should force TURN relay only (useful for troubleshooting)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const env = (import.meta as any).env as Record<string, string | undefined>;
const debugTurnOnly = env.VITE_DEBUG_TURN_ONLY === 'true';
const iceTransportPolicy = debugTurnOnly ? 'relay' : ((env.VITE_ICE_TRANSPORT_POLICY as RTCIceTransportPolicy) || 'all');

if (iceTransportPolicy === 'relay') {
  console.warn('⚠️ FORCING TURN RELAY ONLY - this may help with restrictive networks but requires working TURN');
  if (debugTurnOnly) {
    console.warn('   Reason: VITE_DEBUG_TURN_ONLY=true');
  }
}

export const DEFAULT_WEBRTC_CONFIG: WebRTCConfig = {
  iceServers,
  // Keep aggressive defaults; option to override policy via env
  iceCandidatePoolSize: 10,
  bundlePolicy: 'max-bundle',
  rtcpMuxPolicy: 'require',
  iceTransportPolicy
};

/**
 * Test TURN server connectivity
 * Creates a temporary RTCPeerConnection to test if TURN servers are reachable
 */
export async function testTurnServerConnectivity(iceServers: RTCIceServer[]): Promise<{
  working: boolean;
  testedServers: number;
  workingServers: number;
  errors: string[];
}> {
  const turnServers = iceServers.filter(s => s.username && s.credential);
  const errors: string[] = [];
  let workingServers = 0;

  if (turnServers.length === 0) {
    return {
      working: false,
      testedServers: 0,
      workingServers: 0,
      errors: ['No TURN servers configured']
    };
  }

  console.log('🧪 Testing TURN server connectivity...');

  // Test each TURN server
  for (const server of turnServers) {
    try {
      const testPc = new RTCPeerConnection({
        iceServers: [server],
        iceCandidatePoolSize: 0
      });

      // Create a data channel to trigger ICE gathering
      testPc.createDataChannel('test');

      // Create offer to start ICE gathering
      const offer = await testPc.createOffer();
      await testPc.setLocalDescription(offer);

      // Wait for ICE gathering to complete or timeout
      const result = await Promise.race([
        new Promise<boolean>((resolve) => {
          const timeout = setTimeout(() => {
            resolve(false);
          }, 5000); // 5 second timeout per server

          testPc.onicecandidate = (event) => {
            if (!event.candidate) {
              // ICE gathering complete
              clearTimeout(timeout);
              const hasRelay = testPc.localDescription?.sdp?.includes('typ relay') || false;
              resolve(hasRelay);
            }
          };
        }),
        new Promise<boolean>((resolve) => {
          setTimeout(() => resolve(false), 5000);
        })
      ]);

      testPc.close();

      if (result) {
        workingServers++;
        const url = Array.isArray(server.urls) ? server.urls[0] : server.urls;
        console.log(`✅ TURN server working: ${url}`);
      } else {
        const url = Array.isArray(server.urls) ? server.urls[0] : server.urls;
        errors.push(`TURN server ${url} did not generate relay candidates`);
        console.warn(`⚠️ TURN server may not be working: ${url}`);
      }
    } catch (error: any) {
      const url = Array.isArray(server.urls) ? server.urls[0] : server.urls;
      errors.push(`Error testing ${url}: ${error.message}`);
      console.error(`❌ Error testing TURN server ${url}:`, error);
    }
  }

  const working = workingServers > 0;
  console.log(`🧪 TURN server test complete: ${workingServers}/${turnServers.length} servers working`);

  return {
    working,
    testedServers: turnServers.length,
    workingServers,
    errors
  };
}

