import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { 
  Monitor,
  Smartphone,
  Tablet,
  MapPin,
  Clock,
  Shield,
  AlertTriangle,
  WifiOff,
  MoreVertical,
  Eye,
  RefreshCw,
  Trash2,
  Globe,
  Activity
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface UserSession {
  id: string;
  deviceType: 'desktop' | 'mobile' | 'tablet';
  browser: string;
  os: string;
  ipAddress: string;
  location: string;
  country: string;
  loginTime: string;
  lastActivity: string;
  isCurrent: boolean;
  isSecure: boolean;
  userAgent: string;
  riskLevel: 'low' | 'medium' | 'high';
}

interface SessionManagerProps {
  userId: string;
  onSessionRevoked?: (sessionId: string) => void;
}

export function SessionManager({ userId, onSessionRevoked }: SessionManagerProps) {
  const [sessions, setSessions] = useState<UserSession[]>([]);
  const [selectedSession, setSelectedSession] = useState<UserSession | null>(null);
  const [showSessionDetails, setShowSessionDetails] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Mock session data with Nigerian context
  useEffect(() => {
    const mockSessions: UserSession[] = [
      {
        id: "SES-001",
        deviceType: "desktop",
        browser: "Chrome",
        os: "Windows 11",
        ipAddress: "197.210.55.23",
        location: "Lagos, Nigeria",
        country: "Nigeria",
        loginTime: "2025-01-06T14:30:00Z",
        lastActivity: "2025-01-06T16:45:00Z",
        isCurrent: true,
        isSecure: true,
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        riskLevel: "low"
      },
      {
        id: "SES-002",
        deviceType: "mobile",
        browser: "Safari",
        os: "iOS 17",
        ipAddress: "197.210.55.45",
        location: "Lagos, Nigeria",
        country: "Nigeria",
        loginTime: "2025-01-06T09:15:00Z",
        lastActivity: "2025-01-06T16:20:00Z",
        isCurrent: false,
        isSecure: true,
        userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)",
        riskLevel: "low"
      },
      {
        id: "SES-003",
        deviceType: "desktop",
        browser: "Firefox",
        os: "Ubuntu",
        ipAddress: "105.112.45.78",
        location: "Abuja, Nigeria",
        country: "Nigeria",
        loginTime: "2025-01-05T18:00:00Z",
        lastActivity: "2025-01-05T22:30:00Z",
        isCurrent: false,
        isSecure: false,
        userAgent: "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:91.0) Gecko/20100101",
        riskLevel: "medium"
      },
      {
        id: "SES-004",
        deviceType: "mobile",
        browser: "Chrome",
        os: "Android 13",
        ipAddress: "41.73.252.14",
        location: "Port Harcourt, Nigeria",
        country: "Nigeria",
        loginTime: "2025-01-04T12:45:00Z",
        lastActivity: "2025-01-04T15:20:00Z",
        isCurrent: false,
        isSecure: true,
        userAgent: "Mozilla/5.0 (Linux; Android 13; SM-G991B)",
        riskLevel: "low"
      },
      {
        id: "SES-005",
        deviceType: "desktop",
        browser: "Chrome",
        os: "macOS",
        ipAddress: "8.8.8.8", // Suspicious foreign IP
        location: "Unknown",
        country: "United States",
        loginTime: "2025-01-03T03:22:00Z",
        lastActivity: "2025-01-03T04:15:00Z",
        isCurrent: false,
        isSecure: false,
        userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
        riskLevel: "high"
      }
    ];
    
    setSessions(mockSessions);
  }, [userId]);

  const getDeviceIcon = (deviceType: string) => {
    switch (deviceType) {
      case 'desktop':
        return <Monitor className="h-4 w-4" />;
      case 'mobile':
        return <Smartphone className="h-4 w-4" />;
      case 'tablet':
        return <Tablet className="h-4 w-4" />;
      default:
        return <Monitor className="h-4 w-4" />;
    }
  };

  const getRiskBadge = (riskLevel: string) => {
    const colors = {
      low: "bg-green-100 text-green-800",
      medium: "bg-yellow-100 text-yellow-800",
      high: "bg-red-100 text-red-800"
    };
    
    return (
      <Badge className={colors[riskLevel as keyof typeof colors]}>
        {riskLevel} risk
      </Badge>
    );
  };

  const handleRevokeSession = async (sessionId: string) => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setSessions(prev => prev.filter(s => s.id !== sessionId));
      toast.success("Session revoked successfully");
      setIsLoading(false);
      onSessionRevoked?.(sessionId);
    }, 1000);
  };

  const handleRevokeAllOther = async () => {
    setIsLoading(true);
    
    setTimeout(() => {
      setSessions(prev => prev.filter(s => s.isCurrent));
      toast.success("All other sessions revoked");
      setIsLoading(false);
    }, 1500);
  };

  const handleViewDetails = (session: UserSession) => {
    setSelectedSession(session);
    setShowSessionDetails(true);
  };

  const getTimeSince = (timestamp: string) => {
    const now = new Date();
    const sessionTime = new Date(timestamp);
    const diffMs = now.getTime() - sessionTime.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffDays > 0) return `${diffDays}d ago`;
    if (diffHours > 0) return `${diffHours}h ago`;
    if (diffMins > 0) return `${diffMins}m ago`;
    return "Just now";
  };

  const activeSessions = sessions.filter(s => {
    const lastActivity = new Date(s.lastActivity);
    const now = new Date();
    const hoursDiff = (now.getTime() - lastActivity.getTime()) / (1000 * 60 * 60);
    return hoursDiff < 24; // Consider sessions active if last activity was within 24 hours
  });

  return (
    <div className="space-y-6">
      {/* Session Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Activity className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Active Sessions</p>
                <p className="text-2xl font-bold">{activeSessions.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">High Risk</p>
                <p className="text-2xl font-bold">
                  {sessions.filter(s => s.riskLevel === 'high').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Globe className="h-8 w-8 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Countries</p>
                <p className="text-2xl font-bold">
                  {new Set(sessions.map(s => s.country)).size}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Session Management Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Session Management</CardTitle>
          <CardDescription>Manage your active login sessions across all devices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3 mb-4">
            <Button 
              variant="outline" 
              onClick={handleRevokeAllOther}
              disabled={isLoading}
            >
              <WifiOff className="h-4 w-4 mr-2" />
              Revoke All Other Sessions
            </Button>
            <Button variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Sessions
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Sessions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Your Login Sessions</CardTitle>
          <CardDescription>View and manage all devices that have access to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Device & Browser</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Session Info</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessions.map((session) => (
                <TableRow key={session.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      {getDeviceIcon(session.deviceType)}
                      <div>
                        <p className="font-medium flex items-center gap-2">
                          {session.browser} on {session.os}
                          {session.isCurrent && (
                            <Badge variant="default" className="text-xs">Current</Badge>
                          )}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {session.deviceType.charAt(0).toUpperCase() + session.deviceType.slice(1)}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      <div>
                        <p className="text-sm">{session.location}</p>
                        <p className="text-xs text-muted-foreground font-mono">{session.ipAddress}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">
                        Login: {new Date(session.loginTime).toLocaleDateString('en-NG')}
                      </p>
                      <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>Active {getTimeSince(session.lastActivity)}</span>
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        {session.isSecure ? (
                          <Shield className="h-3 w-3 text-green-500" />
                        ) : (
                          <AlertTriangle className="h-3 w-3 text-red-500" />
                        )}
                        <span className="text-xs">
                          {session.isSecure ? 'Secure' : 'Insecure'}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {getRiskBadge(session.riskLevel)}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewDetails(session)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        {!session.isCurrent && (
                          <DropdownMenuItem 
                            onClick={() => handleRevokeSession(session.id)}
                            className="text-red-600"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Revoke Session
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Session Details Dialog */}
      <Dialog open={showSessionDetails} onOpenChange={setShowSessionDetails}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Session Details</DialogTitle>
            <DialogDescription>
              Detailed information about this login session
            </DialogDescription>
          </DialogHeader>
          
          {selectedSession && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Device Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Device Type</p>
                      <div className="flex items-center gap-2">
                        {getDeviceIcon(selectedSession.deviceType)}
                        <span className="capitalize">{selectedSession.deviceType}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Browser</p>
                      <p>{selectedSession.browser}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Operating System</p>
                      <p>{selectedSession.os}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">User Agent</p>
                      <p className="text-xs font-mono break-all">{selectedSession.userAgent}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Session Security</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Security Status</p>
                      <div className="flex items-center gap-2">
                        {selectedSession.isSecure ? (
                          <Shield className="h-4 w-4 text-green-500" />
                        ) : (
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                        )}
                        <span>{selectedSession.isSecure ? 'Secure Connection' : 'Insecure Connection'}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Risk Level</p>
                      {getRiskBadge(selectedSession.riskLevel)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Session ID</p>
                      <p className="font-mono text-xs">{selectedSession.id}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">IP Address</p>
                      <p className="font-mono">{selectedSession.ipAddress}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Location & Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Location</p>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{selectedSession.location}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Country</p>
                      <p>{selectedSession.country}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Login Time</p>
                      <p>{new Date(selectedSession.loginTime).toLocaleString('en-NG')}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Last Activity</p>
                      <p>{new Date(selectedSession.lastActivity).toLocaleString('en-NG')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setShowSessionDetails(false)}>
                  Close
                </Button>
                {!selectedSession.isCurrent && (
                  <Button 
                    variant="destructive" 
                    onClick={() => {
                      handleRevokeSession(selectedSession.id);
                      setShowSessionDetails(false);
                    }}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Revoke Session
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}