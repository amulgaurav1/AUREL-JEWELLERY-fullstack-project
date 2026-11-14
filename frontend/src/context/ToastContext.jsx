import { createContext, useContext, useState } from 'react';

const ToastContext = createContext();

export function ToastProvider({ children }) {
    const [toast, setToast] = useState(null);

    const showToast = (message, type = 'success') => {
        setToast({
            message,
            type,
        });

        setTimeout(() => {
            setToast(null);
        }, 2500);
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}

            {/* Global Toast */}
            {toast && (
                <div className="fixed top-6 right-6 z-[9999]">
                    <div
                        className={`
                            px-6 py-4
                            rounded-full
                            shadow-xl
                            backdrop-blur-md
                            text-sm
                            tracking-wide
                            flex items-center gap-3
                            animate-[toastIn_0.3s_ease-out]
                            ${toast.type === 'error'
                                ? 'bg-red-600 text-white'
                                : 'bg-emerald text-ivory'
                            }
                        `}
                    >
                        {toast.type === 'success' ? '✓' : '✕'}

                        <span>{toast.message}</span>
                    </div>
                </div>
            )}
        </ToastContext.Provider>
    );
}

export function useToast() {
    return useContext(ToastContext);
}