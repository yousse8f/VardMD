import { Request, Response } from 'express';
import { config } from '../config/env';

export const getIceServers = async (req: Request, res: Response) => {
  try {
    const iceServers: any[] = [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun.services.mozilla.com' },
      { urls: 'stun:stun.nextcloud.com:443' },
    ];

    // Check for TURN credentials in environment variables
    const turnUrl = process.env.TURN_URL || process.env.VITE_TURN_URLS;
    const turnUsername = process.env.TURN_USERNAME || process.env.VITE_TURN_USERNAME;
    const turnPassword = process.env.TURN_PASSWORD || process.env.VITE_TURN_CREDENTIAL;

    console.log('🔍 Backend TURN Configuration Check:', {
      TURN_URL: turnUrl ? `✅ Set: ${turnUrl}` : '❌ Missing',
      TURN_USERNAME: turnUsername ? `✅ Set: ${turnUsername}` : '❌ Missing',
      TURN_PASSWORD: turnPassword ? '✅ Set (hidden)' : '❌ Missing',
    });

    if (turnUrl && turnUsername && turnPassword) {
      // Split by comma or whitespace and clean up URLs
      const urlList = turnUrl
        .split(/[\s,]+/)
        .map(url => url.trim())
        .filter(url => url.length > 0)
        .map(url => {
          // Add turn: prefix if missing and not already stun: or turn:
          if (!url.startsWith('turn:') && !url.startsWith('stun:') && !url.startsWith('turns:')) {
            return `turn:${url}`;
          }
          return url;
        });

      console.log(`🔧 Processing ${urlList.length} TURN URLs:`, urlList);

      // CRITICAL FIX: Create a separate server entry for each TURN URL
      // WebRTC cannot use multiple URLs in a single server entry properly
      urlList.forEach(url => {
        const isTcpOnlyPort = url.includes(':443') || url.includes(':80');
        const alreadyHasTransport = url.includes('?transport=');
        const isTurns = url.startsWith('turns:');

        if (isTcpOnlyPort && !alreadyHasTransport && !isTurns) {
          // Ports 443 and 80 are TCP-only - add TCP transport
          const tcpUrl = url + '?transport=tcp';
          iceServers.push({
            urls: tcpUrl,
            username: turnUsername,
            credential: turnPassword
          });
          console.log(`  ✅ Added TCP-only TURN: ${tcpUrl}`);
        } else if (!isTcpOnlyPort && !alreadyHasTransport && !isTurns) {
          // For other ports (like 3478), add both UDP (default) and TCP variant
          // Add the original URL (UDP by default)
          iceServers.push({
            urls: url,
            username: turnUsername,
            credential: turnPassword
          });
          console.log(`  ✅ Added UDP TURN: ${url}`);

          // Also add TCP variant for firewall traversal
          const tcpUrl = url + '?transport=tcp';
          iceServers.push({
            urls: tcpUrl,
            username: turnUsername,
            credential: turnPassword
          });
          console.log(`  ✅ Added TCP TURN: ${tcpUrl}`);
        } else {
          // URL already has transport specified or is TURNS (TLS), use as-is
          iceServers.push({
            urls: url,
            username: turnUsername,
            credential: turnPassword
          });
          console.log(`  ✅ Added TURN as-is: ${url}`);
        }
      });

      const turnServerCount = iceServers.filter(s => s.username && s.credential).length;
      console.log(`✅ Total TURN servers configured: ${turnServerCount}`);
    } else {
      console.warn('⚠️ TURN servers not configured. Cross-network video calls may fail.');
      if (!turnUrl) console.warn('  Missing: TURN_URL or VITE_TURN_URLS');
      if (!turnUsername) console.warn('  Missing: TURN_USERNAME or VITE_TURN_USERNAME');
      if (!turnPassword) console.warn('  Missing: TURN_PASSWORD or VITE_TURN_CREDENTIAL');
    }

    console.log(`📊 Total ICE servers to return: ${iceServers.length} (${iceServers.filter(s => !s.username).length} STUN, ${iceServers.filter(s => s.username).length} TURN)`);

    res.json({ iceServers });
  } catch (error: any) {
    console.error('❌ Error fetching ICE servers:', error);
    res.status(500).json({ error: 'Failed to fetch ICE servers' });
  }
};
