import {create} from "zustand/react";

type Toast = {
    id: number;
    message: string;
}

type State = {
    toasts: Toast[];
}

type Action = {
    addToast: (toast: Toast) => void;
    removeToast: (id: number) => void;
}

export const useToastsStore = create<State & Action>()((set) => ({
    toasts: [],
    addToast: (toast: Toast) => set((state) => ({ toasts: [...state.toasts, toast] })),
    removeToast: (id: number) => set((state) => ({ toasts: state.toasts.filter(toast => toast.id !== id) })),
}));