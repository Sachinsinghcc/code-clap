import { create } from "zustand";

const appStore = create((set) => ({
  isMenuClicked: false,
  setMenu: () =>
    set((state) => ({
      isMenuClicked: !state.isMenuClicked,
    })),
    closeMenu: () => set({ isMenuClicked: false })
}));

export default appStore;
