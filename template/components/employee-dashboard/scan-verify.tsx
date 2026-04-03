"use client";

import { useState } from "react";
import { Camera, CheckCircle, XCircle, RefreshCw, Shield, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

interface VerificationResult {
  success: boolean;
  transactionId: string;
  amount: number;
  guestName: string;
  roomNumber: string;
  timestamp: Date;
}

interface ScanVerifyProps {
  onVerify?: (result: VerificationResult) => void;
}

export function ScanVerify({ onVerify }: ScanVerifyProps) {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const handleScan = () => {
    setScanning(true);
    setShowResult(false);

    // Simulate scanning
    setTimeout(() => {
      const mockResult: VerificationResult = {
        success: Math.random() > 0.2,
        transactionId: `TXN${Date.now()}`,
        amount: Math.floor(Math.random() * 5000) + 500,
        guestName: "Abebe Kebede",
        roomNumber: "302",
        timestamp: new Date(),
      };

      setResult(mockResult);
      setScanning(false);
      setShowResult(true);
      onVerify?.(mockResult);
    }, 2000);
  };

  const handleReset = () => {
    setResult(null);
    setShowResult(false);
  };

  return (
    <div className="glass rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Payment Verification</h3>
            <p className="text-xs text-muted-foreground">Scan Telebirr QR to verify</p>
          </div>
        </div>
      </div>

      {/* Camera View */}
      <div className="p-4">
        {!showResult ? (
          <div className="relative">
            {/* Camera Placeholder */}
            <div
              className={cn(
                "aspect-[4/3] rounded-2xl flex flex-col items-center justify-center transition-all",
                scanning
                  ? "bg-primary/5 border-2 border-primary"
                  : "bg-muted border-2 border-dashed border-border"
              )}
            >
              {scanning ? (
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    <div className="absolute inset-0 border-4 border-primary/30 rounded-2xl" />
                    <div className="absolute inset-0 border-t-4 border-primary rounded-2xl animate-spin" />
                    <Camera className="absolute inset-0 m-auto w-10 h-10 text-primary" />
                  </div>
                  <p className="text-primary font-medium">Scanning...</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Point camera at payment QR code
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <div className="w-20 h-20 rounded-2xl bg-muted-foreground/10 flex items-center justify-center mx-auto mb-4">
                    <Camera className="w-10 h-10 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground font-medium">Camera Preview</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {/* {% if camera_available %} */}
                    Tap to start scanning
                    {/* {% endif %} */}
                  </p>
                </div>
              )}

              {/* Scan Frame Overlay */}
              {scanning && (
                <div className="absolute inset-8 border-2 border-primary/50 rounded-xl">
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-primary rounded-tl-lg" />
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-primary rounded-tr-lg" />
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-primary rounded-bl-lg" />
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-primary rounded-br-lg" />
                </div>
              )}
            </div>

            {/* Scan Button */}
            <button
              onClick={handleScan}
              disabled={scanning}
              className={cn(
                "w-full mt-4 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all",
                scanning
                  ? "bg-muted text-muted-foreground cursor-not-allowed"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              )}
            >
              {scanning ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Camera className="w-5 h-5" />
                  Start Scanning
                </>
              )}
            </button>
          </div>
        ) : (
          /* Result View */
          <div className="space-y-4">
            <div
              className={cn(
                "rounded-2xl p-6 text-center",
                result?.success
                  ? "bg-green-500/10 border-2 border-green-500"
                  : "bg-destructive/10 border-2 border-destructive"
              )}
            >
              {result?.success ? (
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-3" />
              ) : (
                <XCircle className="w-16 h-16 text-destructive mx-auto mb-3" />
              )}
              <h3
                className={cn(
                  "text-xl font-bold mb-1",
                  result?.success ? "text-green-600" : "text-destructive"
                )}
              >
                {result?.success ? "Payment Verified" : "Verification Failed"}
              </h3>
              <p className="text-sm text-muted-foreground">
                {result?.success
                  ? "Transaction confirmed successfully"
                  : "Please try scanning again"}
              </p>
            </div>

            {result?.success && (
              <div className="glass rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Transaction ID</span>
                  <span className="text-sm font-mono font-medium text-foreground">
                    {result.transactionId}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Amount</span>
                  <span className="text-lg font-bold text-primary">
                    ETB {result.amount.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-muted-foreground">Guest</span>
                  <span className="text-sm font-medium text-foreground">{result.guestName}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-muted-foreground">Room</span>
                  <span className="text-sm font-medium text-foreground">{result.roomNumber}</span>
                </div>
              </div>
            )}

            <button
              onClick={handleReset}
              className="w-full py-3 rounded-xl bg-muted text-foreground font-medium hover:bg-muted/80 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Scan Another
            </button>
          </div>
        )}

        {/* Telebirr Badge */}
        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Smartphone className="w-4 h-4" style={{ color: "#00A651" }} />
          <span>Powered by Telebirr</span>
        </div>
      </div>
    </div>
  );
}
