
import React, { useEffect } from 'react';

export interface Toast {
    id: number;
    message: string;
    type: 'success' | 'error' | 'info';
}

interface ToastProps {
    toast: Toast;
    onDismiss: (id: number) => void;
}

const ToastMessage: React.FC<ToastProps> = ({ toast, onDismiss }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onDismiss(toast.id);
        }, 5000);
        return () => clearTimeout(timer);
    }, [toast.id, onDismiss]);

    const baseClasses = "flex items-center w-full max-w-xs p-4 mb-4 text-gray-500 bg-white rounded-lg shadow dark:text-gray-400 dark:bg-gray-800";
    const typeClasses = {
        success: "text-green-500 bg-green-100 dark:bg-green-800 dark:text-green-200",
        error: "text-red-500 bg-red-100 dark:bg-red-800 dark:text-red-200",
        info: "text-blue-500 bg-blue-100 dark:bg-blue-800 dark:text-blue-200",
    };
    const iconPaths = {
        success: "M10 .5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19ZM8.5 13.5l-3-3 1.06-1.06L8.5 11.38l4.94-4.94L14.5 7.5l-6 6Z",
        error: "M10 .5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19ZM10 13a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm-1-8a1 1 0 0 1 1-1h.01a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0V5Z",
        info: "M10 .5a9.5 9.5 0 1 0 0 19 9.5 9.5 0 0 0 0-19ZM9 12a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2H10a1 1 0 0 1-1-1Zm.01-6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z",
    }
    
    return (
        <div className={baseClasses} role="alert">
            <div className={`inline-flex items-center justify-center flex-shrink-0 w-8 h-8 ${typeClasses[toast.type]}`}>
                <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                    <path d={iconPaths[toast.type]} />
                </svg>
            </div>
            <div className="ml-3 text-sm font-normal">{toast.message}</div>
            <button type="button" className="ml-auto -mx-1.5 -my-1.5 bg-white text-gray-400 hover:text-gray-900 rounded-lg focus:ring-2 focus:ring-gray-300 p-1.5 hover:bg-gray-100 inline-flex items-center justify-center h-8 w-8 dark:text-gray-500 dark:hover:text-white dark:bg-gray-800 dark:hover:bg-gray-700" onClick={() => onDismiss(toast.id)}>
                <span className="sr-only">Cerrar</span>
                <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                </svg>
            </button>
        </div>
    );
};

interface ToasterProps {
    toasts: Toast[];
    setToasts: React.Dispatch<React.SetStateAction<Toast[]>>;
}

export const Toaster: React.FC<ToasterProps> = ({ toasts, setToasts }) => {
    const handleDismiss = (id: number) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    };

    return (
        <div className="fixed top-5 right-5 z-50">
            {toasts.map(toast => (
                <ToastMessage key={toast.id} toast={toast} onDismiss={handleDismiss} />
            ))}
        </div>
    );
};
