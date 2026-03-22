"use client";

import { useAppStore } from "@/store/useAppStore";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  MessageSquareText,
  Puzzle,
  BookText,
  BookOpen,
  PenTool,
  X,
  Menu,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Paneli", labelShort: "Dash", icon: LayoutDashboard },
  { href: "/lesen", label: "Lesen", labelShort: "Lesen", icon: BookOpen },
  { href: "/schreiben", label: "Schreiben", labelShort: "Shkrim", icon: PenTool },
  { href: "/redemittel", label: "Redemittel", labelShort: "Reden", icon: MessageSquareText },
  { href: "/builder", label: "Builder", labelShort: "Build", icon: Puzzle },
  { href: "/glossary", label: "Glossary", labelShort: "Glossar", icon: BookText },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar, focusMode } = useAppStore();

  if (focusMode.active) return null;

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 lg:hidden glass rounded-lg p-2 text-osd-text-dim hover:text-osd-accent transition-colors"
        aria-label="Toggle menu"
      >
        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Desktop Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-40 w-56 bg-osd-surface border-r border-osd-border transition-transform duration-300
          lg:translate-x-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="p-5 border-b border-osd-border">
          <Link href="/" onClick={() => sidebarOpen && toggleSidebar()}>
            <h1 className="text-sm font-bold tracking-[0.3em] text-osd-accent text-glow-accent">
              OSD PILOT
            </h1>
            <p className="text-[10px] text-osd-text-dim tracking-widest mt-1">
              B1 MISSION CONTROL
            </p>
          </Link>
        </div>

        {/* Nav */}
        <nav className="p-3 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => sidebarOpen && toggleSidebar()}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs uppercase tracking-wider transition-all duration-200
                  ${isActive
                    ? "bg-osd-accent/10 text-osd-accent border border-osd-accent/20"
                    : "text-osd-text-dim hover:text-osd-text hover:bg-osd-surface-2"
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom status */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-osd-border">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-osd-green animate-pulse" />
            <span className="text-[10px] text-osd-text-dim tracking-widest">
              SYSTEM ONLINE
            </span>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Tab Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-osd-surface border-t border-osd-border">
        <div className="flex items-center justify-around py-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg transition-colors
                  ${isActive ? "text-osd-accent" : "text-osd-text-dim"}
                `}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[9px] uppercase tracking-wider">
                  {item.labelShort}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
