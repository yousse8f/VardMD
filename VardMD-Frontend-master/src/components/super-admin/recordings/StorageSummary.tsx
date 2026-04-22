import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { useStorageSummary } from "../../../hooks/api/useRecordings";
import { LoadingSpinner } from "../../LoadingSpinner";
import { Database, HardDrive, FileText, TrendingUp } from "lucide-react";

/**
 * Format bytes to human readable format
 */
function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
}

export function StorageSummary() {
  const { data, isLoading, error } = useStorageSummary();

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Storage Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <LoadingSpinner />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error || !data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Storage Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            Failed to load storage summary
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HardDrive className="h-5 w-5" />
          Storage Summary
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
            <div className="p-2 rounded-full bg-primary/10">
              <Database className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Recordings</p>
              <p className="text-2xl font-bold">{data.totalRecordings.toLocaleString()}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
            <div className="p-2 rounded-full bg-primary/10">
              <HardDrive className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Storage</p>
              <p className="text-2xl font-bold">{formatBytes(data.totalStorageUsed)}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
            <div className="p-2 rounded-full bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Average File Size</p>
              <p className="text-2xl font-bold">{formatBytes(data.averageFileSize)}</p>
            </div>
          </div>
        </div>

        {/* Storage by Status */}
        {data.storageByStatus && data.storageByStatus.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Storage by Status
            </h3>
            <div className="space-y-2">
              {data.storageByStatus.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{item.status}</Badge>
                    <span className="text-sm text-muted-foreground">
                      {item.count} recording{item.count !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <span className="text-sm font-medium">{formatBytes(item.storageUsed)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Largest Recording */}
        {data.largestRecording && (
          <div className="p-4 rounded-lg bg-muted/30 border border-border">
            <h3 className="text-sm font-semibold mb-2">Largest Recording</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{data.largestRecording.fileName}</p>
                <p className="text-xs text-muted-foreground">ID: {data.largestRecording.id}</p>
              </div>
              <Badge variant="secondary">{formatBytes(data.largestRecording.fileSize)}</Badge>
            </div>
          </div>
        )}

        {/* Recent Uploads */}
        {data.recentUploads && data.recentUploads.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold mb-3">Recent Uploads</h3>
            <div className="space-y-2">
              {data.recentUploads.slice(0, 5).map((upload, index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-muted/20">
                  <span className="text-sm">{new Date(upload.date).toLocaleDateString()}</span>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-muted-foreground">{upload.count} files</span>
                    <span className="font-medium">{formatBytes(upload.storageUsed)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

