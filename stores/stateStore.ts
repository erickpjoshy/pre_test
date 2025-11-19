// stores/useStateStore.ts
import { create } from "zustand";

interface StateStore {
  isLoginModalOpen: boolean;
  toggleLoginModal: () => void;
  isRegisterModalOpen: boolean;
  toggleRegisterModal: () => void;
  isQuizStarted: boolean;
  startQuiz: () => void;
  resetQuizState: () => void;
  currentQuizId: string | null; // Track current quiz ID to detect changes
  setCurrentQuizId: (id: string | null) => void;
  checkOutId: string | null;
  setCheckOutId: (id: string) => void;
  loginScreen: number;
  setLoginScreen: (screen: number) => void;
  userInputPhone: string;
  setUserInputPhone: (phone: string) => void;
}

export const useStateStore = create<StateStore>((set) => ({
  isLoginModalOpen: false,
  toggleLoginModal: () =>
    set((state) => ({ isLoginModalOpen: !state.isLoginModalOpen })),
  isRegisterModalOpen: false,
  toggleRegisterModal: () =>
    set((state) => ({ isRegisterModalOpen: !state.isRegisterModalOpen })),
  isQuizStarted: false,
  startQuiz: () => set({ isQuizStarted: true }),
  resetQuizState: () => set({ isQuizStarted: false }),
  currentQuizId: null,
  setCurrentQuizId: (id: string | null) => set({ currentQuizId: id }),
  checkOutId: null,
  setCheckOutId: (id: string) => set({ checkOutId: id }),
  loginScreen: 1,
  setLoginScreen: (screen: number) => set({ loginScreen: screen }),
  userInputPhone: "",
  setUserInputPhone: (phone: string) => set({ userInputPhone: phone }),
}));