
import React, { useState } from 'react';
import { createReminderFromText } from '../services/geminiService';
import { Reminder } from '../types';

interface GeminiInputProps {
    onSuccess: (reminderData: Partial<Reminder>) => void;
    onError: (message: string) => void;
}

const ThinkingSpinner: React.FC = () => (
    <div className="flex items-center justify-center space-x-2">
        <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
        <span className="text-sm text-purple-600 dark:text-purple-400 ml-2">Pensando...</span>
    </div>
);

const GeminiInput: React.FC<GeminiInputProps> = ({ onSuccess, onError }) => {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || isLoading) return;

        setIsLoading(true);
        try {
            const reminderData = await createReminderFromText(prompt);
            onSuccess(reminderData);
            setPrompt('');
        } catch (error) {
            console.error("Error with Gemini API:", error);
            const errorMessage = error instanceof Error ? error.message : "No se pudo procesar la solicitud.";
            onError(`Error de IA: ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <p className="text-sm text-gray-600 dark:text-gray-400">
                Describe tu recordatorio y la IA lo creará por ti.
            </p>
            <div>
                 <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Ej: Recordarme llamar a mamá mañana a las 6 pm para hablar sobre el viaje"
                    rows={3}
                    className="mt-1 block w-full bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-purple-500 focus:border-purple-500 sm:text-sm"
                    disabled={isLoading}
                />
            </div>
             <button
                type="submit"
                disabled={!prompt.trim() || isLoading}
                className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-purple-300 dark:disabled:bg-purple-800 disabled:cursor-not-allowed transition-all"
            >
                {isLoading ? <ThinkingSpinner /> : 'Crear con IA'}
            </button>
        </form>
    );
};

export default GeminiInput;
