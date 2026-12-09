import {createPortal} from "react-dom";
import {useToastsStore} from "../../../stores/useToastsStore.ts";
import {Toast} from "../components/Toast.tsx";

export function ToastsContainer() {

    const toasts = useToastsStore((state) => state.toasts);

    return createPortal(
        <div
            className={'fixed bottom-6 right-6 z-50 flex flex-col gap-3'}>
            {toasts.map(toast => <Toast message={toast.message} key={toast.id} /> )}
        </div>,
        document.body
    )
}