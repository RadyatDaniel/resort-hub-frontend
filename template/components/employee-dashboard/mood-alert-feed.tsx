"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle, Clock, MessageSquare, Phone, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface MoodAlert {
  id: string;
  roomNumber: string;
  guestName: string;
  sentiment: "negative" | "neutral" | "positive";
  issue: string;
  timestamp: Date;
  priority: "high" | "medium" | "low";
  status: "pending" | "in-progress" | "resolved";
  source: "survey" | "call" | "chat";
}

interface MoodAlertFeedProps {
  alerts?: MoodAlert[];
  onResolve?: (id: string) => void;
  onContact?: (alert: MoodAlert) => void;
}

const defaultAlerts: MoodAlert[] = [
  {
    id: "1",
    roomNumber: "302",
    guestName: "Mr. Tadesse",
    sentiment: "negative",
    issue: "AC Noise",
    timestamp: new Date(Date.now() - 15 * 60000),
    priority: "high",
    status: "pending",
    source: "survey",
  },
  {
    id: "2",
    roomNumber: "415",
    guestName: "Mrs. Alemayehu",
    sentiment: "negative",
    issue: "Slow Room Service",
    timestamp: new Date(Date.now() - 45 * 60000),
    priority: "medium",
    status: "in-progress",
    source: "call",
  },
  {
    id: "3",
    roomNumber: "208",
    guestName: "Mr. Bekele",
    sentiment: "neutral",
    issue: "WiFi Connectivity",
    timestamp: new Date(Date.now() - 120 * 60000),
    priority: "low",
    status: "pending",
    source: "chat",
  },
  {
    id: "4",
    roomNumber: "510",
    guestName: "Ms. Haile",
    sentiment: "positive",
    issue: "Compliment: Great Service",
    timestamp: new Date(Date.now() - 180 * 60000),
    priority: "low",
    status: "resolved",
    source: "survey",
  },
];

const sentimentColors = {
  negative: "border-l-destructive bg-destructive/5",
  neutral: "border-l-savanna-gold bg-savanna-gold/5",
  positive: "border-l-green-500 bg-green-500/5",
};

const priorityBadge = {
  high: "bg-destructive/20 text-destructive",
  medium: "bg-savanna-gold/20 text-savanna-gold",
  low: "bg-muted text-muted-foreground",
};

const statusConfig = {
  pending: { icon: Clock, color: "text-savanna-gold", label: "Pending" },
  "in-progress": { icon: Clock, color: "text-primary", label: "In Progress" },
  resolved: { icon: CheckCircle, color: "text-green-600", label: "Resolved" },
};

export function MoodAlertFeed({ alerts = defaultAlerts, onResolve, onContact }: MoodAlertFeedProps) {
  const [localAlerts, setLocalAlerts] = useState(alerts);
  const [filter, setFilter] = useState<"all" | "pending" | "in-progress" | "resolved">("all");

  const filteredAlerts = localAlerts.filter((a) => filter === "all" || a.status === filter);

  const handleResolve = (id: string) => {
    setLocalAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "resolved" as const } : a))
    );
    onResolve?.(id);
  };

  const getTimeAgo = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  const pendingCount = localAlerts.filter((a) => a.status === "pending").length;

  return (
    <div className="glass rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-destructive/10 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Service Recovery Feed</h3>
              <p className="text-xs text-muted-foreground">
                {pendingCount} alerts need attention
              </p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          {(["all", "pending", "in-progress", "resolved"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium transition-colors capitalize",
                filter === status
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              {status.replace("-", " ")}
            </button>
          ))}
        </div>
      </div>

      {/* Alert List */}
      <div className="divide-y divide-border max-h-[500px] overflow-y-auto">
        {/* {% for alert in mood_alerts %} */}
        {filteredAlerts.map((alert) => {
          const StatusIcon = statusConfig[alert.status].icon;
          return (
            <div
              key={alert.id}
              className={cn(
                "p-4 border-l-4 transition-colors hover:bg-muted/30",
                sentimentColors[alert.sentiment]
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-bold text-foreground">Room {alert.roomNumber}</span>
                    <span className="text-muted-foreground">-</span>
                    <span className="text-sm text-foreground">{alert.guestName}</span>
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase",
                        priorityBadge[alert.priority]
                      )}
                    >
                      {alert.priority}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={cn(
                        "text-sm font-medium capitalize",
                        alert.sentiment === "negative"
                          ? "text-destructive"
                          : alert.sentiment === "positive"
                          ? "text-green-600"
                          : "text-savanna-gold"
                      )}
                    >
                      Sentiment: {alert.sentiment}
                    </span>
                  </div>

                  <p className="text-sm text-foreground mb-2">
                    <span className="text-muted-foreground">Issue:</span> {alert.issue}
                  </p>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <StatusIcon className={cn("w-3 h-3", statusConfig[alert.status].color)} />
                      {statusConfig[alert.status].label}
                    </span>
                    <span>{getTimeAgo(alert.timestamp)}</span>
                    <span className="capitalize">via {alert.source}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-2">
                  {alert.status !== "resolved" && (
                    <>
                      <button
                        onClick={() => onContact?.(alert)}
                        className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                      >
                        <Phone className="w-4 h-4 text-primary" />
                      </button>
                      <button
                        onClick={() => handleResolve(alert.id)}
                        className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center hover:bg-green-500/20 transition-colors"
                      >
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </button>
                    </>
                  )}
                  <button className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {/* {% endfor %} */}
      </div>

      {filteredAlerts.length === 0 && (
        <div className="p-8 text-center">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
          <p className="text-muted-foreground">No alerts in this category.</p>
        </div>
      )}
    </div>
  );
}
