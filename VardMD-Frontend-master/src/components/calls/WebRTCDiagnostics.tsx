import { useEffect, useState } from 'react';
import { DEFAULT_WEBRTC_CONFIG } from '../../types/calls';

/**
 * Diagnostic component to check WebRTC/TURN configuration
 * Use this in development or add to a settings page to verify TURN setup
 */
export function WebRTCDiagnostics() {
  const [diagnostics, setDiagnostics] = useState<{
    envVars: Record<string, string>;
    iceServers: any[];
    hasTURN: boolean;
    relayTestResult: string;
  } | null>(null);

  useEffect(() => {
    // Check environment variables
    const envVars = {
      VITE_TURN_URLS: import.meta.env.VITE_TURN_URLS || '❌ NOT SET',
      VITE_TURN_USERNAME: import.meta.env.VITE_TURN_USERNAME || '❌ NOT SET',
      VITE_TURN_CREDENTIAL: import.meta.env.VITE_TURN_CREDENTIAL ? '✅ SET (hidden)' : '❌ NOT SET',
    };

    // Check ICE servers configuration
    const iceServers = DEFAULT_WEBRTC_CONFIG.iceServers.map(s => ({
      urls: Array.isArray(s.urls) ? s.urls : [s.urls],
      hasCredentials: !!(s.username && s.credential),
      isTURN: !!(s.username && s.credential),
      username: s.username || 'N/A'
    }));

    const hasTURN = DEFAULT_WEBRTC_CONFIG.iceServers.some(s => s.username && s.credential);

    // Test TURN server connectivity
    let relayTestResult = 'Not tested';
    if (hasTURN && typeof RTCPeerConnection !== 'undefined') {
      testTURNConnectivity()
        .then(result => {
          setDiagnostics(prev => prev ? { ...prev, relayTestResult: result } : null);
        })
        .catch(err => {
          setDiagnostics(prev => prev ? { ...prev, relayTestResult: `Test failed: ${err.message}` } : null);
        });
    }

    setDiagnostics({
      envVars,
      iceServers,
      hasTURN,
      relayTestResult: 'Testing...'
    });
  }, []);

  const testTURNConnectivity = async (): Promise<string> => {
    return new Promise((resolve, reject) => {
      try {
        const pc = new RTCPeerConnection(DEFAULT_WEBRTC_CONFIG);
        const candidates: { type: string; protocol: string }[] = [];
        let relayFound = false;

        const timeout = setTimeout(() => {
          pc.close();
          if (relayFound) {
            resolve('✅ RELAY candidates generated - TURN server working!');
          } else {
            resolve('⚠️ No RELAY candidates found - TURN server may not be accessible');
          }
        }, 10000);

        pc.onicecandidate = (event) => {
          if (event.candidate) {
            const type = event.candidate.type;
            candidates.push({
              type,
              protocol: event.candidate.protocol || 'unknown'
            });
            if (type === 'relay') {
              relayFound = true;
              clearTimeout(timeout);
              pc.close();
              resolve('✅ RELAY candidate generated! TURN server is working.');
            }
          } else {
            // ICE gathering complete
            if (!relayFound) {
              clearTimeout(timeout);
              const candidateTypes = candidates.map(c => c.type).join(', ');
              pc.close();
              resolve(`⚠️ No RELAY candidates. Found: ${candidateTypes || 'none'}`);
            }
          }
        };

        pc.createDataChannel('test');
        pc.createOffer()
          .then(offer => pc.setLocalDescription(offer))
          .catch(reject);
      } catch (err: any) {
        reject(err);
      }
    });
  };

  if (!diagnostics) {
    return <div>Loading diagnostics...</div>;
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace', fontSize: '12px' }}>
      <h2>WebRTC/TURN Diagnostics</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <h3>Environment Variables</h3>
        <table style={{ border: '1px solid #ccc', borderCollapse: 'collapse', width: '100%' }}>
          <thead>
            <tr style={{ backgroundColor: '#f0f0f0' }}>
              <th style={{ padding: '8px', textAlign: 'left', border: '1px solid #ccc' }}>Variable</th>
              <th style={{ padding: '8px', textAlign: 'left', border: '1px solid #ccc' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(diagnostics.envVars).map(([key, value]) => (
              <tr key={key}>
                <td style={{ padding: '8px', border: '1px solid #ccc' }}>{key}</td>
                <td style={{ padding: '8px', border: '1px solid #ccc' }}>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>ICE Servers Configuration</h3>
        <div>
          <strong>TURN Servers Configured:</strong> {diagnostics.hasTURN ? '✅ YES' : '❌ NO'}
        </div>
        <div style={{ marginTop: '10px' }}>
          <strong>Total ICE Servers:</strong> {diagnostics.iceServers.length}
        </div>
        <ul style={{ marginTop: '10px' }}>
          {diagnostics.iceServers.map((server, idx) => (
            <li key={idx} style={{ marginBottom: '5px' }}>
              <div>
                <strong>Server {idx + 1}:</strong>
                <div style={{ marginLeft: '20px' }}>
                  <div>URLs: {Array.isArray(server.urls) ? server.urls.join(', ') : server.urls}</div>
                  <div>Type: {server.isTURN ? '🔵 TURN' : '⚪ STUN'}</div>
                  {server.isTURN && <div>Username: {server.username}</div>}
                  <div>Credentials: {server.hasCredentials ? '✅ Set' : '❌ Missing'}</div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>TURN Server Connectivity Test</h3>
        <div>{diagnostics.relayTestResult}</div>
      </div>

      {!diagnostics.hasTURN && (
        <div style={{ 
          padding: '15px', 
          backgroundColor: '#fff3cd', 
          border: '1px solid #ffc107',
          borderRadius: '5px',
          marginTop: '20px'
        }}>
          <h3>⚠️ Warning: TURN Servers Not Configured</h3>
          <p>Video calls will only work on the same network without TURN servers.</p>
          <p><strong>To fix:</strong> Set the following environment variables before building:</p>
          <pre style={{ 
            backgroundColor: '#f5f5f5', 
            padding: '10px', 
            borderRadius: '3px',
            overflow: 'auto'
          }}>
{`VITE_TURN_URLS=turns:turn-vardmd.quantumbytesolution.site:443?transport=tcp,turn:turn-vardmd.quantumbytesolution.site:3478
VITE_TURN_USERNAME=turnuser
VITE_TURN_CREDENTIAL=ChangeMe_StrongPass123!`}
          </pre>
        </div>
      )}
    </div>
  );
}
