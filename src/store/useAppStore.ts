"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface ModuleHealth {
  lesen: number;
  hoeren: number;
  schreiben: number;
  sprechen: number;
}

export interface FocusState {
  active: boolean;
  currentTaskId: string | null;
  timerSeconds: number;
  timerRunning: boolean;
}

interface AppState {
  // Module health (0-100%)
  modules: ModuleHealth;
  updateModuleHealth: (module: keyof ModuleHealth, value: number) => void;

  // Learned redemittel
  learnedRedemittel: string[];
  toggleRedemittel: (id: string) => void;

  // Exam date
  examDate: string;
  setExamDate: (date: string) => void;

  // Focus mode
  focusMode: FocusState;
  toggleFocusMode: () => void;
  setFocusTask: (taskId: string | null) => void;
  setFocusTimer: (seconds: number) => void;
  setTimerRunning: (running: boolean) => void;

  // Sidebar
  sidebarOpen: boolean;
  toggleSidebar: () => void;

  // Glossary bookmarks
  bookmarkedGlossary: string[];
  toggleGlossaryBookmark: (id: string) => void;

  // Sentence builder stats
  sentencesCompleted: number;
  incrementSentencesCompleted: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Module health defaults
      modules: {
        lesen: 0,
        hoeren: 0,
        schreiben: 0,
        sprechen: 0,
      },
      updateModuleHealth: (module, value) =>
        set((state) => ({
          modules: { ...state.modules, [module]: Math.min(100, Math.max(0, value)) },
        })),

      // Redemittel
      learnedRedemittel: [],
      toggleRedemittel: (id) =>
        set((state) => ({
          learnedRedemittel: state.learnedRedemittel.includes(id)
            ? state.learnedRedemittel.filter((r) => r !== id)
            : [...state.learnedRedemittel, id],
        })),

      // Exam date: 41 days from deployment (2026-05-02)
      examDate: "2026-05-02T09:00:00.000Z",
      setExamDate: (date) => set({ examDate: date }),

      // Focus mode
      focusMode: {
        active: false,
        currentTaskId: null,
        timerSeconds: 300,
        timerRunning: false,
      },
      toggleFocusMode: () =>
        set((state) => ({
          focusMode: {
            ...state.focusMode,
            active: !state.focusMode.active,
            timerRunning: false,
          },
        })),
      setFocusTask: (taskId) =>
        set((state) => ({
          focusMode: { ...state.focusMode, currentTaskId: taskId },
        })),
      setFocusTimer: (seconds) =>
        set((state) => ({
          focusMode: { ...state.focusMode, timerSeconds: seconds },
        })),
      setTimerRunning: (running) =>
        set((state) => ({
          focusMode: { ...state.focusMode, timerRunning: running },
        })),

      // Sidebar
      sidebarOpen: false,
      toggleSidebar: () =>
        set((state) => ({ sidebarOpen: !state.sidebarOpen })),

      // Glossary bookmarks
      bookmarkedGlossary: [],
      toggleGlossaryBookmark: (id) =>
        set((state) => ({
          bookmarkedGlossary: state.bookmarkedGlossary.includes(id)
            ? state.bookmarkedGlossary.filter((g) => g !== id)
            : [...state.bookmarkedGlossary, id],
        })),

      // Sentence builder
      sentencesCompleted: 0,
      incrementSentencesCompleted: () =>
        set((state) => ({
          sentencesCompleted: state.sentencesCompleted + 1,
        })),
    }),
    {
      name: "osd-pilot-storage",
    }
  )
);
