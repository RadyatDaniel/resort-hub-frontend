"use client";

import { useState } from "react";
import { LayoutDashboard, QrCode, BarChart3, Settings, Bell, Menu, X, LogOut, User } from "lucide-react";
import { AnomalyAlertBar } from "./anomaly-alert";
import { StrategicCards } from "./strategic-cards";
import { QRMasterTable } from "./qr-master-table";
import { cn } from "@/lib/utils";

type Tab = "overview" | "qr-manager" | "analytics" | "settings";

export function ManagerDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { id: "overview" as Tab, icon: LayoutDashboard, label: "Overview" },
    { id: "qr-manager" as Tab, icon: QrCode, label: "QR Manager" },
    { id: "analytics" as Tab, icon: BarChart3, label: "Analytics" },
    { id: "settings" as Tab, icon: Settings, label: "Settings" },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 w-64 bg-sidebar transform transition-transform duration-300 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-sidebar-border">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sidebar-primary flex items-center justify-center">
                  <span className="text-sidebar-primary-foreground font-bold">R</span>
                </div>
                <div>
                  <h1 className="font-bold text-sidebar-foreground">Resort Hub</h1>
                  <p className="text-xs text-sidebar-foreground/70">Manager Portal</p>
                </div>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden w-8 h-8 rounded-lg bg-sidebar-accent flex items-center justify-center"
              >
                <X className="w-4 h-4 text-sidebar-accent-foreground" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="p-4 border-t border-sidebar-border">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-sidebar-accent/50">
              <div className="w-10 h-10 rounded-full bg-sidebar-primary flex items-center justify-center">
                <User className="w-5 h-5 text-sidebar-primary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sidebar-foreground text-sm truncate">
                  {/* {{ manager.name }} */}
                  Sarah Manager
                </p>
                <p className="text-xs text-sidebar-foreground/70">Resort Manager</p>
              </div>
              <button className="w-8 h-8 rounded-lg hover:bg-sidebar-border flex items-center justify-center">
                <LogOut className="w-4 h-4 text-sidebar-foreground/70" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="bg-card border-b border-border px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden w-10 h-10 rounded-xl bg-muted flex items-center justify-center"
              >
                <Menu className="w-5 h-5 text-foreground" />
              </button>
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  {activeTab === "overview" && "Dashboard Overview"}
                  {activeTab === "qr-manager" && "QR Station Manager"}
                  {activeTab === "analytics" && "Analytics & Reports"}
                  {activeTab === "settings" && "Settings"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="relative w-10 h-10 rounded-xl bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors">
                <Bell className="w-5 h-5 text-foreground" />
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-destructive rounded-full flex items-center justify-center">
                  <span className="text-[10px] font-bold text-white">3</span>
                </span>
              </button>
            </div>
          </div>
        </header>

        {/* Alert Bar */}
        <AnomalyAlertBar />

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-6">
          {activeTab === "overview" && (
            <div className="max-w-5xl space-y-6">
              <StrategicCards />
            </div>
          )}

          {activeTab === "qr-manager" && (
            <div className="max-w-6xl">
              <QRMasterTable />
            </div>
          )}

          {activeTab === "analytics" && (
            <div className="max-w-5xl">
              <div className="glass rounded-2xl p-8 text-center">
                <BarChart3 className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Analytics Dashboard
                </h3>
                <p className="text-muted-foreground">
                  Detailed analytics and reporting features coming soon.
                </p>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="max-w-2xl">
              <div className="glass rounded-2xl p-6 space-y-4">
                <h3 className="font-semibold text-foreground">Resort Settings</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
                    <div>
                      <p className="font-medium text-foreground">AI Insights</p>
                      <p className="text-sm text-muted-foreground">
                        Enable Gemini-powered suggestions
                      </p>
                    </div>
                    <button className="relative w-12 h-6 rounded-full bg-green-500">
                      <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white shadow-sm" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
                    <div>
                      <p className="font-medium text-foreground">Anomaly Alerts</p>
                      <p className="text-sm text-muted-foreground">
                        Real-time utility monitoring
                      </p>
                    </div>
                    <button className="relative w-12 h-6 rounded-full bg-green-500">
                      <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white shadow-sm" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
