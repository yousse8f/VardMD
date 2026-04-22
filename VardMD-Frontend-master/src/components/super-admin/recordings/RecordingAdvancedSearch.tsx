import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Button } from "../../ui/button";
import { Label } from "../../ui/label";
import { Input } from "../../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { useAdvancedSearchRecordings } from "../../../hooks/api/useRecordings";
import type { RecordingFilters, RecordingStatus } from "../../../types/recordings";
import { Search, X } from "lucide-react";

interface RecordingAdvancedSearchProps {
  onSearch: (filters: RecordingFilters) => void;
  onClear: () => void;
}

const statusOptions: RecordingStatus[] = ["Complete", "InProgress", "FlaggedQA", "Processing", "Failed", "Archived"];

const providerRoleOptions = [
  "Cardiologist",
  "Dermatologist",
  "Endocrinologist",
  "General Practitioner",
  "Neurologist",
  "Oncologist",
  "Pediatrician",
  "Psychiatrist",
  "Surgeon",
];

export function RecordingAdvancedSearch({ onSearch, onClear }: RecordingAdvancedSearchProps) {
  const [statuses, setStatuses] = useState<RecordingStatus[]>([]);
  const [providerRoles, setProviderRoles] = useState<string[]>([]);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [durationMin, setDurationMin] = useState("");
  const [durationMax, setDurationMax] = useState("");
  const [fileSizeMin, setFileSizeMin] = useState("");
  const [fileSizeMax, setFileSizeMax] = useState("");

  const handleSearch = () => {
    const filters: RecordingFilters = {};

    if (statuses.length > 0) filters.statuses = statuses;
    if (providerRoles.length > 0) filters.providerRoles = providerRoles;
    if (dateFrom || dateTo) {
      filters.dateRange = {
        from: dateFrom || new Date(0).toISOString(),
        to: dateTo || new Date().toISOString(),
      };
    }
    if (durationMin || durationMax) {
      filters.durationRange = {
        min: durationMin ? parseInt(durationMin) : undefined,
        max: durationMax ? parseInt(durationMax) : undefined,
      };
    }
    if (fileSizeMin || fileSizeMax) {
      filters.fileSizeRange = {
        min: fileSizeMin ? parseFloat(fileSizeMin) : undefined,
        max: fileSizeMax ? parseFloat(fileSizeMax) : undefined,
      };
    }

    onSearch(filters);
  };

  const handleClear = () => {
    setStatuses([]);
    setProviderRoles([]);
    setDateFrom("");
    setDateTo("");
    setDurationMin("");
    setDurationMax("");
    setFileSizeMin("");
    setFileSizeMax("");
    onClear();
  };

  const toggleStatus = (status: RecordingStatus) => {
    setStatuses((prev) =>
      prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
    );
  };

  const toggleProviderRole = (role: string) => {
    setProviderRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Search className="h-5 w-5" />
          Advanced Search
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Status Filter */}
        <div className="space-y-2">
          <Label>Status</Label>
          <div className="flex flex-wrap gap-2">
            {statusOptions.map((status) => (
              <Button
                key={status}
                type="button"
                variant={statuses.includes(status) ? "default" : "outline"}
                size="sm"
                onClick={() => toggleStatus(status)}
              >
                {status}
              </Button>
            ))}
          </div>
        </div>

        {/* Provider Roles Filter */}
        <div className="space-y-2">
          <Label>Provider Roles</Label>
          <div className="flex flex-wrap gap-2">
            {providerRoleOptions.map((role) => (
              <Button
                key={role}
                type="button"
                variant={providerRoles.includes(role) ? "default" : "outline"}
                size="sm"
                onClick={() => toggleProviderRole(role)}
              >
                {role}
              </Button>
            ))}
          </div>
        </div>

        {/* Date Range */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="dateFrom">Date From</Label>
            <Input
              id="dateFrom"
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dateTo">Date To</Label>
            <Input
              id="dateTo"
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
            />
          </div>
        </div>

        {/* Duration Range */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="durationMin">Duration Min (seconds)</Label>
            <Input
              id="durationMin"
              type="number"
              placeholder="e.g., 300"
              value={durationMin}
              onChange={(e) => setDurationMin(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="durationMax">Duration Max (seconds)</Label>
            <Input
              id="durationMax"
              type="number"
              placeholder="e.g., 3600"
              value={durationMax}
              onChange={(e) => setDurationMax(e.target.value)}
            />
          </div>
        </div>

        {/* File Size Range */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fileSizeMin">File Size Min (MB)</Label>
            <Input
              id="fileSizeMin"
              type="number"
              step="0.1"
              placeholder="e.g., 10"
              value={fileSizeMin}
              onChange={(e) => setFileSizeMin(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="fileSizeMax">File Size Max (MB)</Label>
            <Input
              id="fileSizeMax"
              type="number"
              step="0.1"
              placeholder="e.g., 500"
              value={fileSizeMax}
              onChange={(e) => setFileSizeMax(e.target.value)}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <Button onClick={handleSearch} className="flex-1">
            <Search className="h-4 w-4 mr-2" />
            Search
          </Button>
          <Button onClick={handleClear} variant="outline">
            <X className="h-4 w-4 mr-2" />
            Clear
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

