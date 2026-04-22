import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { 
  Shield, 
  Search, 
  Download,
  Filter,
  Eye,
  Calendar,
  User,
  MapPin,
  Clock
} from "lucide-react";

interface AuditEntry {
  id: string;
  timestamp: string;
  action: string;
  entity: string;
  entityId: string;
  superAdminId: string;
  superAdminName: string;
  details: string;
  ipAddress: string;
}

const mockAuditEntries: AuditEntry[] = [
  {
    id: 'audit_001',
    timestamp: '2024-01-28T14:30:00Z',
    action: 'suspend_tenant',
    entity: 'tenant',
    entityId: 'ten_003',
    superAdminId: 'sa_001',
    superAdminName: 'Super Admin',
    details: 'Suspended Abuja Clinic Network for payment failure',
    ipAddress: '192.168.1.100'
  },
  {
    id: 'audit_002',
    timestamp: '2024-01-28T13:15:00Z',
    action: 'change_subscription',
    entity: 'subscription',
    entityId: 'sub_002',
    superAdminId: 'sa_001',
    superAdminName: 'Super Admin',
    details: 'Changed Victoria Medical Center subscription from Basic to Pro',
    ipAddress: '192.168.1.100'
  }
];

export function PlatformAudit() {
  const [auditEntries] = useState<AuditEntry[]>(mockAuditEntries);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEntry, setSelectedEntry] = useState<AuditEntry | null>(null);
  const [showViewDialog, setShowViewDialog] = useState(false);

  return (
    <div className="p-6 space-y-6 bg-background min-h-screen">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Platform Audit Trail</h1>
          <p className="text-muted-foreground">Track all super admin actions and system changes</p>
        </div>
        <Button>
          <Download className="h-4 w-4 mr-2" />
          Export Audit Log
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Audit Entries</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search audit entries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by action" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="suspend_tenant">Suspend Tenant</SelectItem>
                <SelectItem value="change_subscription">Change Subscription</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            {auditEntries.map((entry) => (
              <div key={entry.id} className="p-4 border rounded-lg bg-card">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <Badge variant="outline">{entry.action.replace('_', ' ')}</Badge>
                      <span className="text-sm text-muted-foreground">
                        {new Date(entry.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-1 font-medium">{entry.details}</p>
                    <div className="mt-2 text-sm text-muted-foreground/70">
                      By: {entry.superAdminName} • IP: {entry.ipAddress} • Entity: {entry.entity}#{entry.entityId}
                    </div>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      setSelectedEntry(entry);
                      setShowViewDialog(true);
                    }}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Audit Entry Detail Dialog */}
      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Audit Entry Details</DialogTitle>
            <DialogDescription>
              Detailed information about this platform activity.
            </DialogDescription>
          </DialogHeader>
          {selectedEntry && (
            <div className="space-y-6">
              {/* Header Info */}
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div>
                  <h3 className="font-semibold text-lg">{selectedEntry.details}</h3>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{new Date(selectedEntry.timestamp).toLocaleString()}</span>
                    </div>
                    <Badge variant="outline">{selectedEntry.action.replace('_', ' ')}</Badge>
                  </div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Action Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Shield className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Action Type</p>
                        <p className="text-sm text-muted-foreground">{selectedEntry.action.replace('_', ' ').toUpperCase()}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Entity Type</p>
                        <p className="text-sm text-muted-foreground">{selectedEntry.entity}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Entity ID</p>
                        <p className="text-sm text-muted-foreground">{selectedEntry.entityId}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">User Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Super Admin</p>
                        <p className="text-sm text-muted-foreground">{selectedEntry.superAdminName}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Shield className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Admin ID</p>
                        <p className="text-sm text-muted-foreground">{selectedEntry.superAdminId}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">IP Address</p>
                        <p className="text-sm text-muted-foreground">{selectedEntry.ipAddress}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Full Description */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Action Description</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground leading-relaxed">{selectedEntry.details}</p>
                </CardContent>
              </Card>

              {/* Security Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Security Context</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="font-medium text-muted-foreground">Session ID</p>
                      <p className="text-foreground">sess_8f7e9d6c2a1b</p>
                    </div>
                    <div>
                      <p className="font-medium text-muted-foreground">User Agent</p>
                      <p className="text-foreground truncate">Chrome/120.0.0.0 Safari/537.36</p>
                    </div>
                    <div>
                      <p className="font-medium text-muted-foreground">Risk Level</p>
                      <Badge className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400">Low</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end space-x-3 pt-4">
                <Button variant="outline" onClick={() => setShowViewDialog(false)}>
                  Close
                </Button>
                <Button>
                  <Download className="h-4 w-4 mr-2" />
                  Export Entry
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}