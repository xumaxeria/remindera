
import React, { useState, useCallback } from 'react';
import { useReminders } from './hooks/useReminders';
import { Reminder } from './types';
import ReminderForm from './components/ReminderForm';
import ReminderList from './components/ReminderList';
import GeminiInput from './components/GeminiInput';
import { Toaster, Toast } from './components/Toast';

const App: React.FC = () => {
    const { reminders, addReminder, updateReminder, deleteReminder, duplicateReminder } = useReminders();
    const [editingReminder, setEditingReminder] = useState<Reminder | null>(null);
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
        setToasts(prev => [...prev, { ...toast, id: Date.now() }]);
    }, []);

    const handleSave = (reminder: Reminder) => {
        if (reminders.some(r => r.id === reminder.id)) {
            updateReminder(reminder);
            addToast({ message: 'Recordatorio actualizado con éxito', type: 'success' });
        } else {
            addReminder(reminder);
            addToast({ message: 'Recordatorio creado con éxito', type: 'success' });
        }
        setEditingReminder(null);
    };

    const handleEdit = (id: string) => {
        const reminderToEdit = reminders.find(r => r.id === id);
        if (reminderToEdit) {
            setEditingReminder(reminderToEdit);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handleCancelEdit = () => {
        setEditingReminder(null);
    };

    const handleGeminiSuccess = (reminderData: Partial<Reminder>) => {
        const newReminder: Reminder = {
            id: crypto.randomUUID(),
            title: reminderData.title || '',
            date: reminderData.date || new Date().toISOString().split('T')[0],
            time: reminderData.time || '09:00',
            location: reminderData.location || '',
            note: reminderData.note || '',
            sendEmail: false,
            recipientEmail: ''
        };
        setEditingReminder(newReminder);
        addToast({ message: 'Recordatorio generado por IA. ¡Revisa y guarda!', type: 'info' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto">
                <header className="mb-8 text-center">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
                        Recordatorios Pro
                    </h1>
                    <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
                        Organiza tu día con la ayuda de la IA
                    </p>
                </header>

                <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1 space-y-8">
                        <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                            <h2 className="text-2xl font-bold mb-4 border-b border-gray-200 dark:border-gray-700 pb-2">
                                {editingReminder ? 'Editar Recordatorio' : 'Nuevo Recordatorio'}
                            </h2>
                            <ReminderForm
                                reminder={editingReminder}
                                onSave={handleSave}
                                onCancel={handleCancelEdit}
                            />
                        </section>
                         <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                            <h2 className="text-2xl font-bold mb-4 border-b border-gray-200 dark:border-gray-700 pb-2 flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-500" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.25c-5.376 0-9.75 4.374-9.75 9.75s4.374 9.75 9.75 9.75 9.75-4.374 9.75-9.75S17.376 2.25 12 2.25ZM9.663 4.632a.75.75 0 0 1 .79-.04l5.908 3.41a.75.75 0 0 1 0 1.317l-5.908 3.41a.75.75 0 0 1-1.187-.658V8.437l-3.398 1.96a.75.75 0 0 1-1.187-.658V7.772a.75.75 0 0 1 .79-.718l5.908-1.043a.75.75 0 0 1 .38.012Zm-1.803 9.395a.75.75 0 0 1 .79-.04l5.908 3.41a.75.75 0 0 1 0 1.317l-5.908 3.41a.75.75 0 0 1-1.187-.658v-3.41l-3.398 1.96a.75.75 0 0 1-1.187-.658v-1.967a.75.75 0 0 1 .79-.718l5.908-1.043a.75.75 0 0 1 .38.012Z" /></svg>
                                Modo Inteligente
                            </h2>
                            <GeminiInput onSuccess={handleGeminiSuccess} onError={(msg) => addToast({ message: msg, type: 'error' })} />
                        </section>
                    </div>

                    <div className="lg:col-span-2">
                        <section className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg h-full">
                           <ReminderList
                                reminders={reminders}
                                onEdit={handleEdit}
                                onDelete={deleteReminder}
                                onDuplicate={duplicateReminder}
                                addToast={addToast}
                            />
                        </section>
                    </div>
                </main>
            </div>
            <Toaster toasts={toasts} setToasts={setToasts} />
        </div>
    );
};

export default App;
