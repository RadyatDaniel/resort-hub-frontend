"use client";

import { useState } from "react";
import { QrCode, Search, Plus, Edit2, Trash2, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

interface QRStation {
  id: string;
  stationName: string;
  assignedPuzzle: string;
  location: string;
  scansToday: number;
  status: boolean;
}

interface QRMasterTableProps {
  stations?: QRStation[];
  onToggleStatus?: (id: string, status: boolean) => void;
  onEdit?: (station: QRStation) => void;
  onDelete?: (id: string) => void;
}

const defaultStations: QRStation[] = [
  { id: "1", stationName: "The Pool", assignedPuzzle: "Water Mystery", location: "Level 1", scansToday: 24, status: true },
  { id: "2", stationName: "The Spa", assignedPuzzle: "Relaxation Quest", location: "Level 2", scansToday: 18, status: true },
  { id: "3", stationName: "Safari Deck", assignedPuzzle: "Wildlife Explorer", location: "Rooftop", scansToday: 31, status: true },
  { id: "4", stationName: "The Garden", assignedPuzzle: "Nature Trail", location: "Ground", scansToday: 15, status: false },
  { id: "5", stationName: "Sky Lounge", assignedPuzzle: "Sunset Challenge", location: "Level 5", scansToday: 8, status: true },
  { id: "6", stationName: "Fitness Center", assignedPuzzle: "Health Hero", location: "Level 1", scansToday: 0, status: false },
];

export function QRMasterTable({
  stations = defaultStations,
  onToggleStatus,
  onEdit,
  onDelete,
}: QRMasterTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [localStations, setLocalStations] = useState(stations);

  const filteredStations = localStations.filter(
    (s) =>
      s.stationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.assignedPuzzle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleToggle = (id: string) => {
    setLocalStations((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: !s.status } : s))
    );
    const station = localStations.find((s) => s.id === id);
    if (station) {
      onToggleStatus?.(id, !station.status);
    }
  };

  const activeCount = localStations.filter((s) => s.status).length;
  const totalScans = localStations.reduce((sum, s) => sum + s.scansToday, 0);

  return (
    <div className="glass rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <QrCode className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">QR Station Manager</h3>
              <p className="text-xs text-muted-foreground">
                {activeCount} active of {localStations.length} stations
              </p>
            </div>
          </div>
          <button className="flex items-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
            <Plus className="w-4 h-4" />
            Add Station
          </button>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-savanna-gold/10 rounded-full">
            <Eye className="w-4 h-4 text-savanna-gold" />
            <span className="text-sm font-medium text-foreground">{totalScans} scans today</span>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stations or puzzles..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-primary text-sm"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Station Name
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">
                Assigned Puzzle
              </th>
              <th className="text-left py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">
                Location
              </th>
              <th className="text-center py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Scans
              </th>
              <th className="text-center py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Status
              </th>
              <th className="text-center py-3 px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {/* {% for station in qr_stations %} */}
            {filteredStations.map((station, idx) => (
              <tr
                key={station.id}
                className={cn(
                  "border-b border-border/50 hover:bg-muted/30 transition-colors",
                  idx % 2 === 0 ? "bg-transparent" : "bg-muted/20"
                )}
              >
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">
                        {station.stationName.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{station.stationName}</p>
                      <p className="text-xs text-muted-foreground md:hidden">
                        {station.assignedPuzzle}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4 hidden md:table-cell">
                  <span className="text-sm text-foreground">{station.assignedPuzzle}</span>
                </td>
                <td className="py-3 px-4 hidden lg:table-cell">
                  <span className="text-sm text-muted-foreground">{station.location}</span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={cn(
                      "inline-flex items-center justify-center min-w-[2rem] px-2 py-0.5 rounded-full text-xs font-medium",
                      station.scansToday > 20
                        ? "bg-green-100 text-green-700"
                        : station.scansToday > 0
                        ? "bg-savanna-gold/20 text-savanna-gold"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {station.scansToday}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-center">
                    {/* Toggle Switch */}
                    <button
                      onClick={() => handleToggle(station.id)}
                      className={cn(
                        "relative w-12 h-6 rounded-full transition-colors duration-200",
                        station.status ? "bg-green-500" : "bg-muted"
                      )}
                    >
                      <span
                        className={cn(
                          "absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200",
                          station.status ? "translate-x-7" : "translate-x-1"
                        )}
                      />
                    </button>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onEdit?.(station)}
                      className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                    >
                      <Edit2 className="w-4 h-4 text-primary" />
                    </button>
                    <button
                      onClick={() => onDelete?.(station.id)}
                      className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center hover:bg-destructive/20 transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {/* {% endfor %} */}
          </tbody>
        </table>
      </div>

      {filteredStations.length === 0 && (
        <div className="p-8 text-center">
          <p className="text-muted-foreground">No stations found matching your search.</p>
        </div>
      )}
    </div>
  );
}
