"use client";

import { useState } from "react";
import { Lock, Waves, Sparkles, TreePine, UtensilsCrossed, Dumbbell, Music, Map, Coffee, Tent } from "lucide-react";
import { cn } from "@/lib/utils";

interface PuzzleStation {
  id: string;
  name: string;
  icon: "pool" | "spa" | "garden" | "restaurant" | "gym" | "lounge" | "safari" | "cafe" | "camping";
  status: "locked" | "unlocked" | "found";
  reward?: string;
}

interface PuzzleGridProps {
  stations?: PuzzleStation[];
  onStationClick?: (station: PuzzleStation) => void;
}

const iconMap = {
  pool: Waves,
  spa: Sparkles,
  garden: TreePine,
  restaurant: UtensilsCrossed,
  gym: Dumbbell,
  lounge: Music,
  safari: Map,
  cafe: Coffee,
  camping: Tent,
};

const defaultStations: PuzzleStation[] = [
  { id: "1", name: "The Pool", icon: "pool", status: "found", reward: "10% Spa Discount" },
  { id: "2", name: "The Spa", icon: "spa", status: "found", reward: "Free Massage" },
  { id: "3", name: "The Garden", icon: "garden", status: "unlocked" },
  { id: "4", name: "Restaurant", icon: "restaurant", status: "unlocked" },
  { id: "5", name: "Fitness Center", icon: "gym", status: "locked" },
  { id: "6", name: "Sky Lounge", icon: "lounge", status: "locked" },
  { id: "7", name: "Safari Deck", icon: "safari", status: "unlocked" },
  { id: "8", name: "Cafe", icon: "cafe", status: "locked" },
  { id: "9", name: "Camping Site", icon: "camping", status: "locked" },
];

export function PuzzleGrid({ stations = defaultStations, onStationClick }: PuzzleGridProps) {
  const [recentlyFound, setRecentlyFound] = useState<string | null>(null);

  const handleClick = (station: PuzzleStation) => {
    if (station.status === "unlocked") {
      setRecentlyFound(station.id);
      setTimeout(() => setRecentlyFound(null), 3000);
    }
    onStationClick?.(station);
  };

  const foundCount = stations.filter((s) => s.status === "found").length;

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-foreground">Scavenger Hunt</h2>
          <p className="text-sm text-muted-foreground">Discover all 9 resort stations</p>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 px-3 py-1.5 rounded-full">
          <Map className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold text-primary">{foundCount}/9</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {stations.map((station) => {
          const Icon = iconMap[station.icon];
          const isFound = station.status === "found";
          const isLocked = station.status === "locked";
          const isNewlyFound = recentlyFound === station.id;

          return (
            <button
              key={station.id}
              onClick={() => handleClick(station)}
              disabled={isLocked}
              className={cn(
                "relative aspect-square rounded-2xl p-3 flex flex-col items-center justify-center gap-2 transition-all duration-300",
                isLocked && "bg-muted/50 cursor-not-allowed",
                !isLocked && !isFound && "glass border-2 border-primary/30 hover:border-primary hover:scale-105",
                isFound && "bg-gradient-to-br from-primary to-savanna-forest-light border-2 border-savanna-gold",
                isNewlyFound && "animate-pulse-glow"
              )}
            >
              {isLocked ? (
                <>
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                    <Lock className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <span className="text-xs text-muted-foreground font-medium text-center">
                    Locked
                  </span>
                </>
              ) : (
                <>
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center transition-all",
                      isFound ? "bg-savanna-gold/30" : "bg-primary/10"
                    )}
                  >
                    <Icon
                      className={cn(
                        "w-6 h-6",
                        isFound ? "text-savanna-gold" : "text-primary"
                      )}
                    />
                  </div>
                  <span
                    className={cn(
                      "text-xs font-semibold text-center leading-tight",
                      isFound ? "text-primary-foreground" : "text-foreground"
                    )}
                  >
                    {station.name}
                  </span>
                  {isFound && station.reward && (
                    <div className="absolute -top-1 -right-1 bg-savanna-gold text-savanna-forest text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Found!
                    </div>
                  )}
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
