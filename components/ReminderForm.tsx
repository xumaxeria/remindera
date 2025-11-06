
import React, { useState, useEffect, useMemo } from 'react';
import { Reminder } from '../types';
import { isValidEmail } from '../utils/validation';
import { CancelIcon, SaveIcon } from './icons/EditorIcons';

interface ReminderFormProps {
    reminder: Reminder | null;
    onSave: (reminder: Reminder) => void;
    onCancel: () => void;
}

const ReminderForm: React.FC<ReminderFormProps> = ({ reminder, onSave, onCancel }) => {
    const initialFormState: Reminder = useMemo(() => ({
        id: '',
        title: '',
        date: new Date().toISOString().split('T')[0],
        time: '09:00',
        location: '',
        note: '',
        sendEmail: false,
        recipientEmail: ''
    }), []);

    const [formState, setFormState] = useState<Reminder>(initialFormState);
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (reminder) {
            setFormState(reminder);
        } else {
            setFormState(initialFormState);
        }
        setErrors({});
    }, [reminder, initialFormState]);

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};
        if (!formState.title.trim()) {
            newErrors.title = 'El título es obligatorio.';
        }
        if (!formState.date) {
            newErrors.date = 'La fecha es obligatoria.';
        }
        if (!formState.time) {
            newErrors.time = 'La hora es obligatoria.';
        }
        if (formState.sendEmail && !formState.recipientEmail) {
            newErrors.recipientEmail = 'El correo del destinatario es obligatorio.';
        }
        if (formState.sendEmail && formState.recipientEmail && !isValidEmail(formState.recipientEmail)) {
            newErrors.recipientEmail = 'El formato del correo no es válido.';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
        setFormState(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            onSave({
                ...formState,
                id: formState.id || crypto.randomUUID()
            });
            setFormState(initialFormState);
        }
    };
    
    const isFormValid = useMemo(() => {
        if (!formState.title.trim() || !formState.date || !formState.time) return false;
        if (formState.sendEmail && (!formState.recipientEmail || !isValidEmail(formState.recipientEmail))) return false;
        return true;
    }, [formState]);
    
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Título</label>
                <input type="text" id="title" name="title" value={formState.title} onChange={handleChange} className="mt-1 block w-full bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="Ej: Comprar leche" />
                {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Fecha</label>
                    <input type="date" id="date" name="date" value={formState.date} onChange={handleChange} className="mt-1 block w-full bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    {errors.date && <p className="mt-1 text-sm text-red-500">{errors.date}</p>}
                </div>
                <div>
                    <label htmlFor="time" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Hora</label>
                    <input type="time" id="time" name="time" value={formState.time} onChange={handleChange} className="mt-1 block w-full bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    {errors.time && <p className="mt-1 text-sm text-red-500">{errors.time}</p>}
                </div>
            </div>

            <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Lugar (Opcional)</label>
                <input type="text" id="location" name="location" value={formState.location} onChange={handleChange} className="mt-1 block w-full bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="Ej: Supermercado" />
            </div>

            <div>
                <label htmlFor="note" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nota (Opcional)</label>
                <textarea id="note" name="note" value={formState.note} onChange={handleChange} rows={3} className="mt-1 block w-full bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="Detalles adicionales..."></textarea>
            </div>

            <div className="space-y-2">
                <div className="flex items-center">
                    <input id="sendEmail" name="sendEmail" type="checkbox" checked={formState.sendEmail} onChange={handleChange} className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                    <label htmlFor="sendEmail" className="ml-2 block text-sm text-gray-900 dark:text-gray-200">Enviar por correo</label>
                </div>
                {formState.sendEmail && (
                    <div>
                        <label htmlFor="recipientEmail" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Correo del destinatario</label>
                        <input type="email" id="recipientEmail" name="recipientEmail" value={formState.recipientEmail} onChange={handleChange} className="mt-1 block w-full bg-gray-50 dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="destinatario@ejemplo.com" />
                        {errors.recipientEmail && <p className="mt-1 text-sm text-red-500">{errors.recipientEmail}</p>}
                    </div>
                )}
            </div>
            
            <div className="flex justify-end space-x-3 pt-2">
                {reminder && (
                    <button type="button" onClick={onCancel} className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-md shadow-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500">
                        <CancelIcon className="h-5 w-5 mr-2" />
                        Cancelar
                    </button>
                )}
                <button type="submit" disabled={!isFormValid} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 dark:disabled:bg-blue-800 disabled:cursor-not-allowed">
                    <SaveIcon className="h-5 w-5 mr-2" />
                    {reminder ? 'Actualizar' : 'Guardar'}
                </button>
            </div>
        </form>
    );
};

export default ReminderForm;
