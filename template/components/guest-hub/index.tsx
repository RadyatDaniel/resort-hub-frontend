"use client";

import { useState } from "react";
import { Home, QrCode, Calendar, User, Camera, X } from "lucide-react";
import { GuestHeader } from "./guest-header";
import { ScavengerHunt } from "./scavenger-hunt";
import { ServicesSection } from "./services-section";
import { ConciergeChat } from "./concierge-chat";
import { BookingUI } from "./booking-ui";
import { cn } from "@/lib/utils";

type Tab = "home" | "scan" | "bookings" | "profile";

export function GuestHub() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [showScanner, setShowScanner] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto relative">
      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        {activeTab === "home" && (
          <>
            <GuestHeader
              guestName="Abebe Kebede"
              level={4}
              currentXP={325}
              requiredXP={500}
              weatherActivity="Perfect day for the Garden!"
              weatherCondition="sunny"
              temperature={28}
            />
            <ServicesSection />
            <ScavengerHunt />
          </>
        )}

        {activeTab === "scan" && (
          <div className="p-4">
            <div className="glass-forest rounded-2xl p-6 text-center mb-6">
              <h2 className="text-xl font-bold text-savanna-cream mb-2">Scan QR Code</h2>
              <p className="text-savanna-gold-light text-sm">
                Point your camera at a station QR code to unlock it
              </p>
            </div>
            
            {/* Camera Placeholder */}
            <div className="aspect-square rounded-2xl bg-muted border-2 border-dashed border-primary/30 flex flex-col items-center justify-center">
              <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <QrCode className="w-10 h-10 text-primary" />
              </div>
              <p className="text-muted-foreground text-sm">Camera will appear here</p>
              <p className="text-xs text-muted-foreground mt-1">
                {/* {% if camera_enabled %} */}
                Scanning for QR codes...
                {/* {% endif %} */}
              </p>
            </div>

            <div className="mt-6 glass rounded-2xl p-4">
              <h3 className="font-semibold text-foreground mb-3">Recent Scans</h3>
              <div className="space-y-2">
                {/* {% for scan in recent_scans %} */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-primary/5">
                  <div className="w-8 h-8 rounded-lg bg-savanna-gold flex items-center justify-center">
                    <span className="text-savanna-forest font-bold text-sm">P</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">The Pool</p>
                    <p className="text-xs text-muted-foreground">Found 2 hours ago</p>
                  </div>
                  <span className="text-xs bg-savanna-gold/20 text-savanna-gold px-2 py-1 rounded-full font-medium">
                    +75 XP
                  </span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-xl bg-primary/5">
                  <div className="w-8 h-8 rounded-lg bg-savanna-gold flex items-center justify-center">
                    <span className="text-savanna-forest font-bold text-sm">S</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">The Spa</p>
                    <p className="text-xs text-muted-foreground">Found yesterday</p>
                  </div>
                  <span className="text-xs bg-savanna-gold/20 text-savanna-gold px-2 py-1 rounded-full font-medium">
                    +75 XP
                  </span>
                </div>
                {/* {% endfor %} */}
              </div>
            </div>
          </div>
        )}

        {activeTab === "bookings" && <BookingUI />}

        {activeTab === "profile" && (
          <div className="p-4">
            <GuestHeader
              guestName="Abebe Kebede"
              level={4}
              currentXP={325}
              requiredXP={500}
              weatherActivity="Your Adventure Stats"
              weatherCondition="sunny"
              temperature={28}
            />
            
            <div className="mt-4 space-y-4">
              <div className="glass rounded-2xl p-4">
                <h3 className="font-semibold text-foreground mb-4">Your Rewards</h3>
                <div className="space-y-3">
                  {/* {% for reward in guest.rewards %} */}
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-savanna-gold/10 border border-savanna-gold/30">
                    <div className="w-10 h-10 rounded-xl bg-savanna-gold flex items-center justify-center">
                      <span className="text-lg">🎁</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground text-sm">10% Spa Discount</p>
                      <p className="text-xs text-muted-foreground">Earned from The Pool</p>
                    </div>
                    <button className="text-xs bg-primary text-primary-foreground px-3 py-1.5 rounded-full font-medium">
                      Use
                    </button>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-savanna-gold/10 border border-savanna-gold/30">
                    <div className="w-10 h-10 rounded-xl bg-savanna-gold flex items-center justify-center">
                      <span className="text-lg">🍹</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground text-sm">Welcome Drink</p>
                      <p className="text-xs text-muted-foreground">Earned from Reception</p>
                    </div>
                    <button className="text-xs bg-primary text-primary-foreground px-3 py-1.5 rounded-full font-medium">
                      Use
                    </button>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-savanna-gold/10 border border-savanna-gold/30">
                    <div className="w-10 h-10 rounded-xl bg-savanna-gold flex items-center justify-center">
                      <span className="text-lg">💆</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground text-sm">Free Massage Upgrade</p>
                      <p className="text-xs text-muted-foreground">Earned from The Spa</p>
                    </div>
                    <button className="text-xs bg-primary text-primary-foreground px-3 py-1.5 rounded-full font-medium">
                      Use
                    </button>
                  </div>
                  {/* {% endfor %} */}
                </div>
              </div>

              <div className="glass rounded-2xl p-4">
                <h3 className="font-semibold text-foreground mb-3">Hunt Statistics</h3>
                <div className="grid grid-cols-3 gap-3">
                  <div className="text-center p-3 rounded-xl bg-primary/10">
                    <p className="text-2xl font-bold text-primary">3</p>
                    <p className="text-xs text-muted-foreground">Stations Found</p>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-savanna-gold/10">
                    <p className="text-2xl font-bold text-savanna-gold">7</p>
                    <p className="text-xs text-muted-foreground">Remaining</p>
                  </div>
                  <div className="text-center p-3 rounded-xl bg-primary/10">
                    <p className="text-2xl font-bold text-primary">325</p>
                    <p className="text-xs text-muted-foreground">Total XP</p>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-4">
                <h3 className="font-semibold text-foreground mb-3">Account</h3>
                <div className="space-y-2">
                  <button className="w-full text-left p-3 rounded-xl hover:bg-muted transition-colors flex items-center justify-between">
                    <span className="text-sm text-foreground">Edit Profile</span>
                    <span className="text-muted-foreground">→</span>
                  </button>
                  <button className="w-full text-left p-3 rounded-xl hover:bg-muted transition-colors flex items-center justify-between">
                    <span className="text-sm text-foreground">Notification Settings</span>
                    <span className="text-muted-foreground">→</span>
                  </button>
                  <button className="w-full text-left p-3 rounded-xl hover:bg-muted transition-colors flex items-center justify-between">
                    <span className="text-sm text-foreground">Payment Methods</span>
                    <span className="text-muted-foreground">→</span>
                  </button>
                  <button className="w-full text-left p-3 rounded-xl hover:bg-destructive/10 transition-colors">
                    <span className="text-sm text-destructive">Sign Out</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Scan QR Button */}
      <button
        onClick={() => setShowScanner(true)}
        className="fixed bottom-24 right-4 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-savanna-forest-light shadow-xl flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
        style={{ boxShadow: "0 4px 20px rgba(6, 78, 59, 0.4)" }}
      >
        <Camera className="w-6 h-6 text-savanna-gold" />
      </button>

      {/* Scanner Modal */}
      {showScanner && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowScanner(false)}
          />
          <div className="relative w-full max-w-sm bg-card rounded-3xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="glass-forest p-4 flex items-center justify-between">
              <h3 className="font-bold text-savanna-cream">Scan QR Code</h3>
              <button
                onClick={() => setShowScanner(false)}
                className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Camera View */}
            <div className="aspect-square bg-black relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 relative">
                  {/* Scanner Frame */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-savanna-gold rounded-tl-lg" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-savanna-gold rounded-tr-lg" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-savanna-gold rounded-bl-lg" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-savanna-gold rounded-br-lg" />
                  
                  {/* Scanning Line Animation */}
                  <div className="absolute inset-x-2 h-0.5 bg-gradient-to-r from-transparent via-savanna-gold to-transparent animate-scan" />
                </div>
              </div>
              
              {/* Placeholder Text */}
              <div className="absolute bottom-4 inset-x-0 text-center">
                <p className="text-white/60 text-sm">Point camera at QR code</p>
              </div>
            </div>

            {/* Instructions */}
            <div className="p-4">
              <p className="text-sm text-muted-foreground text-center">
                Find QR codes at each resort station to unlock rewards and earn XP
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Concierge Chat */}
      <ConciergeChat />

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-card/95 backdrop-blur-lg border-t border-border px-2 py-2 z-30">
        <div className="flex items-center justify-around">
          {[
            { id: "home" as Tab, icon: Home, label: "Home" },
            { id: "scan" as Tab, icon: QrCode, label: "Hunt" },
            { id: "bookings" as Tab, icon: Calendar, label: "Book" },
            { id: "profile" as Tab, icon: User, label: "Profile" },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all",
                  isActive ? "bg-primary/10" : "hover:bg-muted"
                )}
              >
                <Icon
                  className={cn(
                    "w-5 h-5 transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                />
                <span
                  className={cn(
                    "text-xs font-medium",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
