"use client";

import { useState } from "react";
import { 
  Lock, 
  Waves, 
  Sparkles, 
  TreePine, 
  UtensilsCrossed, 
  Dumbbell, 
  Music, 
  Map, 
  Coffee, 
  Tent,
  CheckCircle2,
  Trophy,
  Gift
} from "lucide-react";
import { cn } from "@/lib/utils";

interface HuntStation {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  status: "locked" | "unlocked" | "current" | "found";
  xpReward: number;
  reward?: string;
  clue?: string;
}

const defaultStations: HuntStation[] = [
  { 
    id: "1", 
    name: "The Reception", 
    description: "Where your journey begins",
    icon: Trophy,
    status: "found", 
    xpReward: 50,
    reward: "Welcome Drink Voucher"
  },
  { 
    id: "2", 
    name: "The Pool", 
    description: "Crystal waters await",
    icon: Waves,
    status: "found", 
    xpReward: 75,
    reward: "10% Spa Discount"
  },
  { 
    id: "3", 
    name: "The Spa", 
    description: "Relax and rejuvenate",
    icon: Sparkles,
    status: "found", 
    xpReward: 75,
    reward: "Free Massage Upgrade"
  },
  { 
    id: "4", 
    name: "The Garden", 
    description: "Nature's hidden paradise",
    icon: TreePine,
    status: "current", 
    xpReward: 100,
    clue: "Look for the ancient baobab tree near the butterfly garden"
  },
  { 
    id: "5", 
    name: "Restaurant", 
    description: "Culinary excellence",
    icon: UtensilsCrossed,
    status: "locked", 
    xpReward: 75
  },
  { 
    id: "6", 
    name: "Fitness Center", 
    description: "Strength and wellness",
    icon: Dumbbell,
    status: "locked", 
    xpReward: 50
  },
  { 
    id: "7", 
    name: "Sky Lounge", 
    description: "Views from above",
    icon: Music,
    status: "locked", 
    xpReward: 100
  },
  { 
    id: "8", 
    name: "Safari Deck", 
    description: "Wildlife observation point",
    icon: Map,
    status: "locked", 
    xpReward: 150
  },
  { 
    id: "9", 
    name: "Cafe Corner", 
    description: "Ethiopian coffee experience",
    icon: Coffee,
    status: "locked", 
    xpReward: 50
  },
  { 
    id: "10", 
    name: "Camping Site", 
    description: "Under the stars",
    icon: Tent,
    status: "locked", 
    xpReward: 200,
    reward: "Grand Prize: Free Night Stay!"
  },
];

interface ScavengerHuntProps {
  stations?: HuntStation[];
  onStationClick?: (station: HuntStation) => void;
}

export function ScavengerHunt({ stations = defaultStations, onStationClick }: ScavengerHuntProps) {
  const [expandedId, setExpandedId] = useState<string | null>("4"); // Current station expanded by default

  const foundCount = stations.filter((s) => s.status === "found").length;
  const totalXP = stations.filter((s) => s.status === "found").reduce((sum, s) => sum + s.xpReward, 0);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-foreground">Scavenger Hunt</h2>
          <p className="text-sm text-muted-foreground">Find all 10 hidden stations</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-primary/10 px-3 py-1.5 rounded-full">
            <Map className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">{foundCount}/10</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground">Hunt Progress</span>
          <span className="text-xs font-semibold text-savanna-gold">{totalXP} XP Earned</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary to-savanna-gold rounded-full transition-all duration-500"
            style={{ width: `${(foundCount / 10) * 100}%` }}
          />
        </div>
      </div>

      {/* Station List */}
      <div className="space-y-3">
        {/* {% for station in hunt_stations %} */}
        {stations.map((station, index) => {
          const Icon = station.icon;
          const isFound = station.status === "found";
          const isCurrent = station.status === "current";
          const isLocked = station.status === "locked";
          const isExpanded = expandedId === station.id;

          return (
            <div
              key={station.id}
              onClick={() => !isLocked && toggleExpand(station.id)}
              className={cn(
                "rounded-2xl transition-all duration-300 overflow-hidden",
                isLocked && "opacity-60",
                isCurrent && "ring-2 ring-savanna-gold animate-pulse-border",
                isFound && "bg-gradient-to-r from-primary/10 to-transparent",
                !isLocked && !isFound && !isCurrent && "glass",
                !isLocked && "cursor-pointer hover:shadow-md"
              )}
            >
              {/* Main Row */}
              <div className={cn(
                "flex items-center gap-3 p-4",
                isLocked && "bg-muted/30"
              )}>
                {/* Station Number */}
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0",
                  isFound && "bg-primary text-primary-foreground",
                  isCurrent && "bg-savanna-gold text-savanna-forest",
                  isLocked && "bg-muted text-muted-foreground"
                )}>
                  {isFound ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : (
                    index + 1
                  )}
                </div>

                {/* Icon */}
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                  isFound && "bg-primary/20",
                  isCurrent && "bg-savanna-gold/20",
                  isLocked && "bg-muted"
                )}>
                  {isLocked ? (
                    <Lock className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <Icon className={cn(
                      "w-6 h-6",
                      isFound && "text-primary",
                      isCurrent && "text-savanna-gold"
                    )} />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className={cn(
                      "font-semibold text-sm truncate",
                      isLocked ? "text-muted-foreground" : "text-foreground"
                    )}>
                      {station.name}
                    </h3>
                    {isCurrent && (
                      <span className="text-[10px] font-bold bg-savanna-gold text-savanna-forest px-2 py-0.5 rounded-full shrink-0">
                        CURRENT
                      </span>
                    )}
                    {isFound && station.reward && (
                      <Gift className="w-4 h-4 text-savanna-gold shrink-0" />
                    )}
                  </div>
                  <p className={cn(
                    "text-xs truncate",
                    isLocked ? "text-muted-foreground/60" : "text-muted-foreground"
                  )}>
                    {isLocked ? "Complete previous stations to unlock" : station.description}
                  </p>
                </div>

                {/* XP Badge */}
                <div className={cn(
                  "px-2 py-1 rounded-full text-xs font-semibold shrink-0",
                  isFound && "bg-primary/20 text-primary",
                  isCurrent && "bg-savanna-gold/20 text-savanna-gold",
                  isLocked && "bg-muted text-muted-foreground"
                )}>
                  +{station.xpReward} XP
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && !isLocked && (
                <div className={cn(
                  "px-4 pb-4 pt-0 border-t",
                  isFound && "border-primary/20",
                  isCurrent && "border-savanna-gold/30"
                )}>
                  {isCurrent && station.clue && (
                    <div className="mt-3 p-3 rounded-xl bg-savanna-gold/10 border border-savanna-gold/30">
                      <p className="text-xs font-medium text-savanna-gold mb-1">Clue:</p>
                      <p className="text-sm text-foreground">{station.clue}</p>
                    </div>
                  )}
                  
                  {isFound && station.reward && (
                    <div className="mt-3 p-3 rounded-xl bg-primary/10 border border-primary/30">
                      <p className="text-xs font-medium text-primary mb-1">Reward Earned:</p>
                      <p className="text-sm text-foreground font-medium">{station.reward}</p>
                    </div>
                  )}

                  {isCurrent && (
                    <p className="text-xs text-muted-foreground mt-3 text-center">
                      Scan the QR code at this location to claim your reward
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {/* {% endfor %} */}
      </div>

      {/* Grand Prize Teaser */}
      <div className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-savanna-gold/20 to-primary/10 border border-savanna-gold/30">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-savanna-gold flex items-center justify-center">
            <Trophy className="w-6 h-6 text-savanna-forest" />
          </div>
          <div>
            <h3 className="font-bold text-foreground">Grand Prize Awaits!</h3>
            <p className="text-sm text-muted-foreground">Complete all 10 stations to win a free night stay</p>
          </div>
        </div>
      </div>
    </div>
  );
}
