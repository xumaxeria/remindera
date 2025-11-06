
import { useState, useEffect, useCallback } from 'react';
import { Reminder } from '../types';

const STORAGE_KEY = 'react-reminders-app';

const getInitialReminders = (): Reminder[] => {
    try {
        const savedReminders = localStorage.getItem(STORAGE_KEY);
        if (savedReminders) {
            return JSON.parse(savedReminders);
        }
    } catch (error) {
        console.error("Error reading from localStorage", error);
    }
    // Return sample data if localStorage is empty or fails
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);

    return [
        {
            id: crypto.randomUUID(),
            title: 'Reunión de equipo',
            date: tomorrow.toISOString().split('T')[0],
            time: '10:00',
            location: 'Online - Zoom',
            note: 'Preparar la presentación de resultados trimestrales.',
            sendEmail: true,
            recipientEmail: 'equipo@ejemplo.com'
        },
        {
            id: crypto.randomUUID(),
            title: 'Cita con el dentista',
            date: nextWeek.toISOString().split('T')[0],
            time: '15:30',
            location: 'Clínica Dental Sonrisas',
            note: '',
            sendEmail: false,
            recipientEmail: ''
        },
        {
            id: crypto.randomUUID(),
            title: 'Comprar tarta para cumpleaños',
            date: new Date().toISOString().split('T')[0],
            time: '18:00',
            location: 'Pastelería Dulce Momento',
            note: 'Tarta de chocolate y fresas. ¡No olvidar las velas!',
            sendEmail: false,
            recipientEmail: ''
        }
    ];
};

export const useReminders = () => {
    const [reminders, setReminders] = useState<Reminder[]>(getInitialReminders);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(reminders));
        } catch (error) {
            console.error("Error writing to localStorage", error);
        }
    }, [reminders]);

    const addReminder = useCallback((reminder: Omit<Reminder, 'id'>) => {
        const newReminder: Reminder = { ...reminder, id: crypto.randomUUID() };
        setReminders(prev => [newReminder, ...prev]);
    }, []);

    const updateReminder = useCallback((updatedReminder: Reminder) => {
        setReminders(prev => prev.map(r => r.id === updatedReminder.id ? updatedReminder : r));
    }, []);

    const deleteReminder = useCallback((id: string) => {
        setReminders(prev => prev.filter(r => r.id !== id));
    }, []);
    
    const duplicateReminder = useCallback((id: string) => {
        const original = reminders.find(r => r.id === id);
        if (original) {
            const duplicated: Omit<Reminder, 'id'> = {
                ...original,
                title: `${original.title} (Copia)`
            };
            addReminder(duplicated);
        }
    }, [reminders, addReminder]);

    return { reminders, addReminder, updateReminder, deleteReminder, duplicateReminder };
};
