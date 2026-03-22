"use client";

import { useState, useEffect } from "react";
import { Download, X, Smartphone } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function PWAInstallButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsInstalled(true);
      return;
    }

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowBanner(true);
    };

    window.addEventListener("beforeinstallprompt", handler);

    // iOS detection (no beforeinstallprompt)
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isInStandalone = window.matchMedia("(display-mode: standalone)").matches;
    if (isIOS && !isInStandalone) {
      setShowBanner(true);
    }

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setIsInstalled(true);
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  };

  if (isInstalled || !showBanner) return null;

  const isIOS = typeof navigator !== "undefined" && /iPad|iPhone|iPod/.test(navigator.userAgent);

  return (
    <div className="glass glow-accent rounded-xl p-4 animate-float-in border border-osd-accent/20">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-osd-accent/15 flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5 text-osd-accent" />
          </div>
          <div>
            <p className="text-sm font-bold text-osd-text">
              Instalo OSD Pilot
            </p>
            <p className="text-[10px] text-osd-text-dim mt-0.5">
              {isIOS
                ? "Shtypni Share → \"Add to Home Screen\" për instalim"
                : "Instaloni si aplikacion në telefonin tuaj — Install as app on your phone"}
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowBanner(false)}
          className="text-osd-text-muted hover:text-osd-text-dim transition-colors shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {!isIOS && deferredPrompt && (
        <button
          onClick={handleInstall}
          className="mt-3 w-full flex items-center justify-center gap-2 bg-osd-accent text-osd-bg px-4 py-2.5 rounded-lg text-xs uppercase tracking-wider font-bold hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:scale-[1.02] transition-all duration-300"
        >
          <Download className="w-4 h-4" />
          Install App
        </button>
      )}

      {isIOS && (
        <div className="mt-3 flex items-center gap-2 bg-osd-surface-2 rounded-lg p-3">
          <span className="text-lg">📤</span>
          <p className="text-[10px] text-osd-text-dim">
            Tap the <span className="text-osd-accent font-bold">Share</span> button, then select <span className="text-osd-accent font-bold">&quot;Add to Home Screen&quot;</span>
          </p>
        </div>
      )}
    </div>
  );
}
