"use client";

import { Sun, Cloud, CloudRain, Thermometer } from "lucide-react";

interface GuestHeaderProps {
  guestName: string;
  level: number;
  maxLevel?: number;
  currentXP: number;
  requiredXP: number;
  weatherActivity: string;
  weatherCondition: "sunny" | "cloudy" | "rainy";
  temperature: number;
}

export function GuestHeader({
  guestName = "Guest",
  level = 3,
  maxLevel = 10,
  currentXP = 245,
  requiredXP = 400,
  weatherActivity = "Pool Day",
  weatherCondition = "sunny",
  temperature = 28,
}: GuestHeaderProps) {
  const progressPercent = (currentXP / requiredXP) * 100;

  const WeatherIcon = {
    sunny: Sun,
    cloudy: Cloud,
    rainy: CloudRain,
  }[weatherCondition];

  return (
    <header className="glass-forest text-primary-foreground p-5 rounded-b-3xl">
      {/* Guest Welcome */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-savanna-gold-light text-sm font-medium">Welcome back</p>
          <h1 className="text-2xl font-bold text-savanna-cream">{guestName}</h1>
        </div>
        <div className="w-12 h-12 rounded-full bg-savanna-gold/20 border-2 border-savanna-gold flex items-center justify-center">
          <span className="text-savanna-gold font-bold text-lg">
            {guestName.charAt(0).toUpperCase()}
          </span>
        </div>
      </div>

      {/* Level Progress */}
      <div className="glass rounded-xl p-4 mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-savanna-gold flex items-center justify-center">
              <span className="text-savanna-forest font-bold text-sm">{level}</span>
            </div>
            <div>
              <p className="text-savanna-forest font-semibold text-sm">Explorer Level</p>
              <p className="text-savanna-forest-light text-xs">
                {currentXP}/{requiredXP} XP to Level {level + 1}
              </p>
            </div>
          </div>
          <span className="text-xs text-savanna-forest-light">
            {level}/{maxLevel}
          </span>
        </div>
        <div className="w-full h-3 bg-savanna-cream-dark rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-savanna-gold to-savanna-gold-light rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Smart Weather Badge */}
      <div className="flex items-center gap-3 glass rounded-xl p-3">
        <div className="w-10 h-10 rounded-full bg-savanna-gold/20 flex items-center justify-center">
          <WeatherIcon className="w-5 h-5 text-savanna-gold" />
        </div>
        <div className="flex-1">
          <p className="text-savanna-forest font-semibold text-sm">Smart Suggestion</p>
          <p className="text-savanna-forest-light text-xs">{weatherActivity}</p>
        </div>
        <div className="flex items-center gap-1 text-savanna-forest">
          <Thermometer className="w-4 h-4" />
          <span className="text-sm font-medium">{temperature}°C</span>
        </div>
      </div>
    </header>
  );
}
