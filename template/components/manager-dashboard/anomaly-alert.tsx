"use client";

import { AlertTriangle, X, Droplets, Zap, Thermometer, TrendingUp } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface AnomalyAlert {
  id: string;
  type: "water" | "electricity" | "temperature" | "occupancy";
  severity: "warning" | "critical";
  message: string;
  location: string;
  timestamp: Date;
}

interface AnomalyAlertBarProps {
  alerts?: AnomalyAlert[];
  onDismiss?: (id: string) => void;
}

const iconMap = {
  water: Droplets,
  electricity: Zap,
  temperature: Thermometer,
  occupancy: TrendingUp,
};

const defaultAlerts: AnomalyAlert[] = [
  {
    id: "1",
    type: "water",
    severity: "critical",
    message: "Water usage spiking 340% above normal",
    location: "Block B",
    timestamp: new Date(),
  },
];

export function AnomalyAlertBar({ alerts = defaultAlerts, onDismiss }: AnomalyAlertBarProps) {
  const [dismissed, setDismissed] = useState<string[]>([]);

  const visibleAlerts = alerts.filter((a) => !dismissed.includes(a.id));
  const criticalAlert = visibleAlerts.find((a) => a.severity === "critical");

  if (visibleAlerts.length === 0) {
    return (
      <div className="bg-primary/10 border-b border-primary/20 px-4 py-3">
        <div className="flex items-center gap-2 text-primary">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-sm font-medium">All systems operating normally</span>
        </div>
      </div>
    );
  }

  const handleDismiss = (id: string) => {
    setDismissed((prev) => [...prev, id]);
    onDismiss?.(id);
  };

  return (
    <div
      className={cn(
        "border-b px-4 py-3 transition-colors",
        criticalAlert
          ? "bg-destructive/10 border-destructive/30 animate-alert-flash"
          : "bg-savanna-gold/10 border-savanna-gold/30"
      )}
    >
      {visibleAlerts.map((alert) => {
        const Icon = iconMap[alert.type];
        return (
          <div key={alert.id} className="flex items-center gap-3">
            <div
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center",
                alert.severity === "critical" ? "bg-destructive/20" : "bg-savanna-gold/20"
              )}
            >
              {alert.severity === "critical" ? (
                <AlertTriangle className="w-4 h-4 text-destructive" />
              ) : (
                <Icon className="w-4 h-4 text-savanna-gold" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p
                className={cn(
                  "text-sm font-semibold truncate",
                  alert.severity === "critical" ? "text-destructive" : "text-foreground"
                )}
              >
                ALERT: {alert.location} {alert.message}
              </p>
              <p className="text-xs text-muted-foreground">
                {alert.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
            <button
              onClick={() => handleDismiss(alert.id)}
              className="w-6 h-6 rounded-full bg-muted/50 flex items-center justify-center hover:bg-muted transition-colors"
            >
              <X className="w-3 h-3 text-muted-foreground" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
