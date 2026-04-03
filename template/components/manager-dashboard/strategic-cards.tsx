"use client";

import { TrendingUp, TrendingDown, Lightbulb, Sparkles, Users, DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface RevenueData {
  revenue: number;
  expense: number;
  target: number;
  percentChange: number;
}

interface AIInsight {
  id: string;
  type: "staffing" | "pricing" | "promotion" | "maintenance";
  suggestion: string;
  impact: string;
  confidence: number;
}

interface StrategicCardsProps {
  revenueData?: RevenueData;
  insights?: AIInsight[];
  occupancyRate?: number;
  checkIns?: number;
  checkOuts?: number;
}

const defaultRevenueData: RevenueData = {
  revenue: 485000,
  expense: 125000,
  target: 600000,
  percentChange: 12.5,
};

const defaultInsights: AIInsight[] = [
  {
    id: "1",
    type: "staffing",
    suggestion: "Reduce lobby staff by 2 based on low 4 PM check-ins predicted",
    impact: "Save ETB 4,500/day",
    confidence: 87,
  },
  {
    id: "2",
    type: "pricing",
    suggestion: "Increase weekend rates by 15% - competitor analysis shows room",
    impact: "Potential +ETB 28,000",
    confidence: 92,
  },
];

export function StrategicCards({
  revenueData = defaultRevenueData,
  insights = defaultInsights,
  occupancyRate = 78,
  checkIns = 12,
  checkOuts = 8,
}: StrategicCardsProps) {
  const netRevenue = revenueData.revenue - revenueData.expense;
  const targetProgress = (revenueData.revenue / revenueData.target) * 100;
  const isPositive = revenueData.percentChange > 0;

  return (
    <div className="space-y-4">
      {/* Quick Stats Row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="glass rounded-xl p-3 text-center">
          <p className="text-2xl font-bold text-primary">{occupancyRate}%</p>
          <p className="text-xs text-muted-foreground">Occupancy</p>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1">
            <ArrowUpRight className="w-4 h-4 text-green-600" />
            <p className="text-2xl font-bold text-foreground">{checkIns}</p>
          </div>
          <p className="text-xs text-muted-foreground">Check-ins</p>
        </div>
        <div className="glass rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1">
            <ArrowDownRight className="w-4 h-4 text-savanna-gold" />
            <p className="text-2xl font-bold text-foreground">{checkOuts}</p>
          </div>
          <p className="text-xs text-muted-foreground">Check-outs</p>
        </div>
      </div>

      {/* Revenue vs Expense Gauge */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Daily Performance</h3>
              <p className="text-xs text-muted-foreground">Revenue vs Target</p>
            </div>
          </div>
          <div
            className={cn(
              "flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium",
              isPositive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
            )}
          >
            {isPositive ? (
              <TrendingUp className="w-3 h-3" />
            ) : (
              <TrendingDown className="w-3 h-3" />
            )}
            {Math.abs(revenueData.percentChange)}%
          </div>
        </div>

        {/* Visual Gauge */}
        <div className="space-y-3">
          <div className="flex items-end justify-between gap-4">
            {/* Revenue Bar */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-muted-foreground">Revenue</span>
                <span className="text-sm font-semibold text-primary">
                  ETB {revenueData.revenue.toLocaleString()}
                </span>
              </div>
              <div className="h-8 bg-muted rounded-lg overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-savanna-forest-light rounded-lg transition-all duration-500"
                  style={{ width: `${targetProgress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <span className="text-muted-foreground">Expenses:</span>
              <span className="font-medium text-foreground">
                ETB {revenueData.expense.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-savanna-gold" />
              <span className="text-muted-foreground">Net:</span>
              <span className="font-bold text-savanna-gold">
                ETB {netRevenue.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-border">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Target: ETB {revenueData.target.toLocaleString()}</span>
              <span className="text-primary font-medium">{targetProgress.toFixed(0)}% achieved</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Strategy Insights */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-10 h-10 rounded-xl bg-savanna-gold/20 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-savanna-gold" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">AI Strategy Insights</h3>
            <p className="text-xs text-muted-foreground">Powered by Gemini</p>
          </div>
        </div>

        <div className="space-y-3">
          {/* {% for insight in ai_insights %} */}
          {insights.map((insight) => (
            <div
              key={insight.id}
              className="p-4 rounded-xl bg-gradient-to-r from-primary/5 to-savanna-gold/5 border border-primary/10"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-savanna-gold/20 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-4 h-4 text-savanna-gold" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground font-medium leading-snug">
                    {insight.suggestion}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                      {insight.impact}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {insight.confidence}% confidence
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {/* {% endfor %} */}
        </div>
      </div>
    </div>
  );
}
