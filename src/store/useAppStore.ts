import { create } from 'zustand';

interface AppState {
  hasOpenedEnvelope: boolean;
  setHasOpenedEnvelope: (opened: boolean) => void;
  currentSectionId: string | null;
  setCurrentSectionId: (id: string | null) => void;
  isAudioPlaying: boolean;
  setIsAudioPlaying: (playing: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  hasOpenedEnvelope: false,
  setHasOpenedEnvelope: (opened) => set({ hasOpenedEnvelope: opened }),
  currentSectionId: null,
  setCurrentSectionId: (id) => set({ currentSectionId: id }),
  isAudioPlaying: false,
  setIsAudioPlaying: (playing) => set({ isAudioPlaying: playing }),
}));
