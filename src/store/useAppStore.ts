import { create } from "zustand";

type AppState = {
    isApiUpdate: boolean;
    setIsApiUpdate: (value: boolean) => void;
    isAppLoaded: boolean;
    setIsAppLoaded: (value: boolean) => void;
};

export const useAppStore = create<AppState>((set) => ({
    isApiUpdate: false,
    setIsApiUpdate: (value) => set({ isApiUpdate: value }),
    isAppLoaded: false,
    setIsAppLoaded: (value) => set({ isAppLoaded: value })
}));
