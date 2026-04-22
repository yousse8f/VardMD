import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Search,
  Filter,
  Download,
  Eye,
  MoreVertical,
  FileDown,
  ChevronLeft,
  ChevronRight,
  Video,
  Clock,
  AlertCircle,
} from "lucide-react";
import { useRecordings, useExportRecordings, useFlagRecording, recordingQueryKeys } from "../../hooks/api/useRecordings";
import { useQueryClient } from "@tanstack/react-query";
import { LoadingSpinner } from "../LoadingSpinner";
import { RecordingDetailsModal } from "./recordings/RecordingDetailsModal";
import { QCReviewModal } from "./recordings/QCReviewModal";
import { UpdateStatusModal } from "./recordings/UpdateStatusModal";
import { RecordingAdvancedSearch } from "./recordings/RecordingAdvancedSearch";
import { StorageSummary } from "./recordings/StorageSummary";
import type { RecordingFilters, RecordingStatus, Recording, PaginatedRecordingsResponse } from "../../types/recordings";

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

/**
 * Format seconds to MM:SS
 */
function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Get status badge variant
 */
function getStatusVariant(status: RecordingStatus): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "Complete":
      return "default";
    case "FlaggedQA":
      return "destructive";
    case "Failed":
      return "destructive";
    default:
      return "secondary";
  }
}

export function RecordingsManagement() {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<RecordingFilters>({
    page: 1,
    limit: 20,
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showAdvancedSearch, setShowAdvancedSearch] = useState(false);
  const [selectedRecording, setSelectedRecording] = useState<string | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showQCModal, setShowQCModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [recordingForAction, setRecordingForAction] = useState<string | null>(null);

  const { data, isLoading, error } = useRecordings(filters);
  const exportRecordings = useExportRecordings();
  const flagRecording = useFlagRecording();

  useEffect(() => {
    console.log("Recordings data", data);
    console.log("Recordings error", error);
    console.log("Recordings isLoading", isLoading);
    if (exportRecordings) {
      console.log("Recordings exportRecordings.isPending", exportRecordings.isPending);
      console.log("Recordings exportRecordings.isSuccess", exportRecordings.isSuccess);
      console.log("Recordings exportRecordings.isError", exportRecordings.isError);
      console.log("Recordings exportRecordings.isIdle", exportRecordings.isIdle);
    }
  }, [data, error, isLoading, exportRecordings]);

  const recordings = data?.data || [];
  const meta = data?.meta;

  const handleSearch = () => {
    setFilters((prev) => ({
      ...prev,
      search: searchQuery || undefined,
      statuses: statusFilter !== "all" ? [statusFilter as RecordingStatus] : undefined,
      page: 1, // Reset to first page on new search
    }));
  };

  const handleAdvancedSearch = (advancedFilters: RecordingFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...advancedFilters,
      page: 1,
    }));
    setShowAdvancedSearch(false);
  };

  const handleClearFilters = () => {
    setFilters({ page: 1, limit: 20 });
    setSearchQuery("");
    setStatusFilter("all");
  };

  const handlePageChange = (newPage: number) => {
    setFilters((prev) => ({ ...prev, page: newPage }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewDetails = (recordingId: string) => {
    setSelectedRecording(recordingId);
    setShowDetailsModal(true);
  };

  const handleExport = () => {
    exportRecordings.mutate(filters);
  };

  const handleFlagForQA = (recordingId: string) => {
    setRecordingForAction(recordingId);
    setShowQCModal(true);
  };

  const handleUpdateStatus = (recordingId: string) => {
    setRecordingForAction(recordingId);
    setShowStatusModal(true);
  };




  // const recordings = data?.data || [];
  // const meta = data?.meta;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Recordings Management</h2>
          <p className="text-muted-foreground">Manage and review video session recordings</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport} disabled={exportRecordings.isPending}>
            <FileDown className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Storage Summary */}
      <StorageSummary />

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search recordings by name, provider, or patient..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="flex h-10 w-32 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="all">All Status</option>
                <option value="Complete">Complete</option>
                <option value="Incomplete">Incomplete</option>
                <option value="InProgress">In Progress</option>
                <option value="FlaggedQA">Flagged QA</option>
                <option value="Processing">Processing</option>
                <option value="Failed">Failed</option>
                <option value="Archived">Archived</option>
                <option value="SavedForReview">Saved For Review</option>
                <option value="Corrupted">Corrupted</option>
              </select>
              <Button variant="outline" onClick={() => setShowAdvancedSearch(!showAdvancedSearch)}>
                <Filter className="h-4 w-4 mr-2" />
                Advanced
              </Button>
              <Button onClick={handleSearch}>Search</Button>
              <Button variant="outline" onClick={handleClearFilters}>
                Clear
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Advanced Search */}
      {showAdvancedSearch && (
        <RecordingAdvancedSearch
          onSearch={handleAdvancedSearch}
          onClear={handleClearFilters}
        />
      )}

      {/* Recordings Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            Recordings {meta && `(${meta.total || 0})`}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <LoadingSpinner />
            </div>
          ) : error ? (
            <div className="text-center py-12 text-muted-foreground">
              Failed to load recordings. Please try again.
            </div>
          ) : recordings.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              No recordings found. {searchQuery && "Try adjusting your search filters."}
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>File Name</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Duration</TableHead>
                      <TableHead>File Size</TableHead>
                      <TableHead>Provider</TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Uploaded</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recordings.map((recording) => (
                      <TableRow key={recording.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Video className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <p className="font-medium">{recording.fileName}</p>
                              <p className="text-xs text-muted-foreground">ID: {recording.id}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={getStatusVariant(recording.status)}>
                            {recording.status}
                          </Badge>
                          {recording.flaggedForQA && (
                            <Badge variant="destructive" className="ml-2">
                              <AlertCircle className="h-3 w-3 mr-1" />
                              QA
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            {formatDuration(recording.duration)}
                          </div>
                        </TableCell>
                        <TableCell>{formatBytes(recording.fileSize)}</TableCell>
                        <TableCell>
                          {recording.providerName ? (
                            <div>
                              <p className="text-sm">{recording.providerName}</p>
                              {recording.providerRole && (
                                <p className="text-xs text-muted-foreground">{recording.providerRole}</p>
                              )}
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {recording.patientName || <span className="text-muted-foreground">-</span>}
                        </TableCell>
                        <TableCell>
                          {recording.uploadedAt ? (() => {
                            try {
                              const date = new Date(recording.uploadedAt);
                              return isNaN(date.getTime()) ? "N/A" : date.toLocaleDateString();
                            } catch {
                              return "N/A";
                            }
                          })() : "N/A"}
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleViewDetails(recording.id)}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleFlagForQA(recording.id)}>
                                <AlertCircle className="h-4 w-4 mr-2" />
                                Flag for QA
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleUpdateStatus(recording.id)}>
                                Update Status
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {meta && meta.totalPages > 1 && (
                <div className="flex items-center justify-between mt-4 pt-4 border-t">
                  <div className="text-sm text-muted-foreground">
                    Showing {((meta.page - 1) * meta.limit) + 1} to{" "}
                    {Math.min(meta.page * meta.limit, meta.total)} of {meta.total} recordings
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(meta.page - 1)}
                      disabled={!meta.hasPrevPage || meta.page === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handlePageChange(meta.page + 1)}
                      disabled={!meta.hasNextPage}
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Modals */}
      {selectedRecording && (
        <RecordingDetailsModal
          recordingId={selectedRecording}
          open={showDetailsModal}
          onClose={() => {
            setShowDetailsModal(false);
            setSelectedRecording(null);
          }}
        />
      )}

      {recordingForAction && (
        <>
          <QCReviewModal
            recordingId={recordingForAction}
            open={showQCModal}
            onClose={() => {
              setShowQCModal(false);
              setRecordingForAction(null);
            }}
            onSuccess={() => {
              // Refetch recordings
              queryClient.invalidateQueries({ queryKey: recordingQueryKeys.lists() });
              if (recordingForAction) {
                queryClient.invalidateQueries({ queryKey: recordingQueryKeys.detail(recordingForAction) });
              }
            }}
          />
          <UpdateStatusModal
            recordingId={recordingForAction}
            open={showStatusModal}
            onClose={() => {
              setShowStatusModal(false);
              setRecordingForAction(null);
            }}
            onSuccess={() => {
              // Refetch recordings
              queryClient.invalidateQueries({ queryKey: recordingQueryKeys.lists() });
              if (recordingForAction) {
                queryClient.invalidateQueries({ queryKey: recordingQueryKeys.detail(recordingForAction) });
              }
            }}
          />
        </>
      )}
    </div>
  );
}

